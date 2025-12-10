// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,

  SYSTEM: 'CC',
	SYSTEM_NAME: 'CALLCENTER',
  SYSTEM_URL: 'http://localhost/',
  //KEY_RECAPTCHA3: '6LdCglQbAAAAAPJugel88fhPXyyxC7Ip2KOsI3vV',
  KEY_RECAPTCHA3: 'JBSWY3DPEHPK3PXP',

  API_AUTENTICACION: 'localhost:8000/auth/login',
  API_URL: 'http://localhost:8000',

  URL_LOGUEO_PRINCIPAL: 'http://localhost/login',
	URL_LOGOUT_PRINCIPAL: 'http://localhost/login',
  VERSION: undefined
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
