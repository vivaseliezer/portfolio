/**
 * Shared Cloud API Configuration — Orlando Vivas Full-Stack Portfolio
 * Automatically uses local .NET 10 server during development and
 * Microsoft Azure App Service in production.
 */
(function () {
  const isLocal =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  const AZURE_PROD_API = 'https://orlandovivas-api.azurewebsites.net';
  const LOCAL_DEV_API = 'http://127.0.0.1:5080';

  const apiBase = isLocal ? LOCAL_DEV_API : AZURE_PROD_API;
  window.ORLANDO_CLOUD_API = apiBase;
  window.ORLANDO_API_DOCS = `${apiBase}/swagger`;
})();
