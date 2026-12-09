const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Artilo } = require('../dist/nodes/Artilo/Artilo.node');
const { NO_CREDENTIAL_FIELDS_NOTICE } = require('../dist/nodes/shared/constants');

const contextFor = (credentials, calls) => ({
	getNode: () => ({ credentials }),
	getNodeParameter: () => 'client',
	getCredentials: async () => {
		calls.push('getCredentials');
		return { baseUrl: 'https://api.artilo.com' };
	},
	helpers: {
		httpRequestWithAuthentication: async (_name, options) => {
			calls.push(options.url);
			return { statusCode: 200, body: [] };
		},
	},
});

test('asks for the credential instead of failing while the step has none', async () => {
	const { getCreateFields, getUpdateFields } = new Artilo().methods.resourceMapping;
	for (const load of [getCreateFields, getUpdateFields]) {
		const calls = [];
		const result = await load.call(contextFor(undefined, calls));
		assert.deepEqual(result, { fields: [], emptyFieldsNotice: NO_CREDENTIAL_FIELDS_NOTICE });
		assert.deepEqual(calls, []);
	}
});

test('loads the fields once the step has its credential', async () => {
	const calls = [];
	const context = contextFor({ artiloApi: { id: 'cred-1', name: 'Artilo' } }, calls);
	const result = await new Artilo().methods.resourceMapping.getCreateFields.call(context);
	assert.deepEqual(result, { fields: [] });
	assert.deepEqual(calls, [
		'getCredentials',
		'https://api.artilo.com/api/v1/integrations/connectors/clients/fields',
	]);
});
