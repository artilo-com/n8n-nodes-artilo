/** Every route of the shared integration API Artilo serves to Zapier and n8n. */
export const API_PREFIX = '/api/v1/integrations/connectors';

export const CREDENTIAL_NAME = 'artiloApi';

export const SIGNATURE_HEADER = 'x-artilo-signature';
export const SIGNATURE_VERSION = 'v1';
/** An event signed longer ago than this is refused as a possible replay. */
export const SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

/**
 * Shown in place of a step's fields while it has no credential. n8n loads the
 * fields as soon as a new step opens, and attaches the credential to the
 * first Artilo step of a workflow only a moment later. It does not load them
 * again when the credential changes, so reopening the step is what loads them.
 */
export const NO_CREDENTIAL_FIELDS_NOTICE =
	'The fields load once this step has its Artilo credential. Choose it above if it is empty, then close and reopen this step.';
