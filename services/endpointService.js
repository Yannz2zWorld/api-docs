'use strict';
// Memuat endpoint dari folder plugin/ (satu file .js = satu endpoint, format di plugin/README.md)
// dan memasangnya ke Express. Jawaban selalu JSON: { status, creator, result } atau { status, message }.
const fs = require('fs');
const path = require('path');
const settings = require('../settings');
const cdnUploadService = require('./cdnUploadService');
const apiKeyService = require('./apiKeyService');
const premiumService = require('./premiumService');
const { loadAccount } = require('../lib/session');

const PLUGIN_FOLDER = path.join(__dirname, '..', 'plugin');
const loadedEndpoints = [];

function readEndpointProblem(endpoint) {
  if (!endpoint || typeof endpoint !== 'object') return 'isi file bukan object';
  if (typeof endpoint.name !== 'string' || !endpoint.name.trim()) return 'name kosong';
  if (typeof endpoint.path !== 'string' || !/^\/api\/[a-z0-9/_-]+$/i.test(endpoint.path)) return 'path harus diawali /api/';
  if (!['GET', 'POST'].includes(String(endpoint.method || 'GET').toUpperCase())) return 'method harus GET atau POST';
  if (typeof endpoint.run !== 'function') return 'run bukan function';
  return '';
}

function describeEndpoint(endpoint) {
  return {
    name: endpoint.name,
    category: endpoint.category || 'Lainnya',
    path: endpoint.path,
    method: endpoint.method,
    description: endpoint.description || '',
    premium: endpoint.premium === true,
    parameters: endpoint.parameters
  };
}

// Endpoint Premium: boleh dipakai user Premium (atau developer) lewat ?apikey= / header x-api-key,
// atau dari browser yang sedang login (tombol "Coba" di Docs).
async function checkPremiumAccess(request, response) {
  const givenKey = request.get('x-api-key') || request.query.apikey || '';
  if (givenKey) {
    const keyOwner = await apiKeyService.findKeyOwner(givenKey);
    if (!keyOwner || keyOwner.userStatus !== 'active') return { statusCode: 401, message: 'API key-nya salah atau udah nggak berlaku.' };
    const premiumState = premiumService.readPremiumState({ email: keyOwner.email, tier: keyOwner.tier, tier_expires_at: keyOwner.tierExpiresAt });
    return premiumState.isPremium ? null : { statusCode: 403, message: 'Endpoint ini khusus Premium. Ambil paketnya di /premium.' };
  }
  const account = await loadAccount(request, response).catch(() => null);
  if (!account) return { statusCode: 401, message: 'Endpoint Premium butuh apikey. Bikin dulu di halaman Home ya.' };
  const premiumState = await premiumService.readUserPremium(account.id);
  return premiumState.isPremium ? null : { statusCode: 403, message: 'Endpoint ini khusus Premium. Ambil paketnya di /premium.' };
}

function makeEndpointHandler(endpoint) {
  return async function handleEndpoint(request, response) {
    if (endpoint.premium === true) {
      let accessProblem;
      try {
        accessProblem = await checkPremiumAccess(request, response);
      } catch {
        accessProblem = { statusCode: 503, message: 'Cek akses gagal. Coba lagi sebentar ya.' };
      }
      if (accessProblem) return response.status(accessProblem.statusCode).json({ status: false, creator: settings.creatorName, message: accessProblem.message });
    }
    const givenValues = endpoint.method === 'POST' ? { ...request.query, ...(request.body || {}) } : { ...request.query };
    delete givenValues.apikey;
    const missingParameters = endpoint.parameters
      .filter((parameter) => parameter.required && (givenValues[parameter.name] === undefined || givenValues[parameter.name] === ''))
      .map((parameter) => parameter.name);
    if (missingParameters.length) {
      return response.status(400).json({ status: false, creator: settings.creatorName, message: `Parameter wajib belum diisi: ${missingParameters.join(', ')}` });
    }
    try {
      const endpointResult = await endpoint.run({ values: givenValues, request, cdn: cdnUploadService });
      response.json({ status: true, creator: settings.creatorName, result: endpointResult });
    } catch (error) {
      console.error(`Endpoint ${endpoint.path} gagal:`, (error && error.code) || (error && error.message) || error);
      const statusCode = Number(error && error.statusCode) || 500;
      const publicMessage = (error && error.publicMessage) || 'Endpoint lagi error. Coba lagi nanti ya.';
      if (!response.headersSent) response.status(statusCode).json({ status: false, creator: settings.creatorName, message: publicMessage });
    }
  };
}

function loadEndpoints(app) {
  if (!fs.existsSync(PLUGIN_FOLDER)) return loadedEndpoints;
  const usedPaths = new Set();
  for (const fileName of fs.readdirSync(PLUGIN_FOLDER).sort()) {
    if (!fileName.endsWith('.js')) continue;
    let endpoint;
    try {
      endpoint = require(path.join(PLUGIN_FOLDER, fileName));
    } catch (error) {
      console.error(`plugin/${fileName} gagal dimuat:`, error.message);
      continue;
    }
    const problem = readEndpointProblem(endpoint);
    if (problem) { console.error(`plugin/${fileName} dilewati: ${problem}`); continue; }
    if (usedPaths.has(endpoint.path)) { console.error(`plugin/${fileName} dilewati: path ${endpoint.path} sudah dipakai`); continue; }
    endpoint.method = String(endpoint.method || 'GET').toUpperCase();
    endpoint.parameters = Array.isArray(endpoint.parameters) ? endpoint.parameters : [];
    usedPaths.add(endpoint.path);
    loadedEndpoints.push(endpoint);
    if (endpoint.method === 'POST') app.post(endpoint.path, makeEndpointHandler(endpoint));
    else app.get(endpoint.path, makeEndpointHandler(endpoint));
  }
  return loadedEndpoints;
}

function listEndpoints() {
  return loadedEndpoints.map(describeEndpoint);
}

function isEndpointPath(requestPath) {
  return loadedEndpoints.some((endpoint) => endpoint.path === requestPath);
}

module.exports = { loadEndpoints, listEndpoints, isEndpointPath };
