import type { FieldType, ResourceMapperField } from 'n8n-workflow';

/** A field as `GET /<resource>/fields` describes it, for leads, clients, companies and deals. */
export interface ArtiloField {
	key: string;
	label: string;
	type: string;
	required: boolean;
	readOnly: boolean;
	choices?: Array<{ id: string; label: string }> | null;
	/** A currency field: its value is in the currency's minor units (cents), as Artilo stores it. */
	minorUnits?: boolean;
}

/** Artilo field types as n8n names them. Anything new reads as text. */
const N8N_TYPES: Record<string, FieldType> = {
	string: 'string',
	number: 'number',
	boolean: 'boolean',
	datetime: 'dateTime',
};

/**
 * The mapping form has no help text, so a currency field says in its label that
 * it takes cents, as Create Deal's unit price does.
 */
const displayNameOf = (field: ArtiloField): string =>
	field.minorUnits ? `${field.label} (in Cents)` : field.label;

/**
 * A writable field in the mapping form. Its id is Artilo's stable key
 * (`first_name`, `custom_<definitionId>`), so renaming a field in Artilo never
 * breaks a mapping. Owners, statuses and select options are dropdowns.
 */
export const toMappingField = (field: ArtiloField): ResourceMapperField => {
	const choices = Array.isArray(field.choices) ? field.choices : null;
	return {
		id: field.key,
		displayName: displayNameOf(field),
		required: Boolean(field.required),
		defaultMatch: false,
		canBeUsedToMatch: false,
		display: true,
		type: choices ? 'options' : (N8N_TYPES[field.type] ?? 'string'),
		...(choices && {
			options: choices.map((choice) => ({ name: choice.label, value: choice.id })),
		}),
	};
};

export const toMappingFields = (fields: ArtiloField[]): ResourceMapperField[] =>
	fields.filter((field) => !field.readOnly).map(toMappingField);
