import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

/**
 * Build the Apify Actor input from node parameters.
 * Only the real Actor inputs are sent; the Output / Fields parameters shape the
 * data we return, they are not part of the Actor input.
 */
export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		q: context.getNodeParameter('q', itemIndex),
		hl: context.getNodeParameter('hl', itemIndex),
		window: context.getNodeParameter('window', itemIndex),
	};
}

const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Quote',
				value: 'quote',
			},
		],
		default: 'quote',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['quote'],
			},
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a finance quote',
				description: 'Get a Google Finance quote for a ticker',
			},
		],
		default: 'get',
	},
];

const actorProperties: INodeProperties[] = [
	{
		displayName: 'Ticker Query',
		name: 'q',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. GOOGL:NASDAQ',
		description: 'The ticker and exchange to look up, for example GOOGL:NASDAQ or BTC-USD',
		displayOptions: { show: { resource: ['quote'], operation: ['get'] } },
	},
	{
		displayName: 'Language Code',
		name: 'hl',
		type: 'string',
		default: 'en',
		placeholder: 'e.g. en',
		description: 'Two-letter language code for the results',
		displayOptions: { show: { resource: ['quote'], operation: ['get'] } },
	},
	{
		displayName: 'Window',
		name: 'window',
		type: 'options',
		options: [
			{ name: '1 Day', value: '1D' },
			{ name: '1 Month', value: '1M' },
			{ name: '1 Year', value: '1Y' },
			{ name: '5 Days', value: '5D' },
			{ name: '5 Years', value: '5Y' },
			{ name: '6 Months', value: '6M' },
			{ name: 'Max', value: 'MAX' },
			{ name: 'Year to Date', value: 'YTD' },
		],
		default: '1D',
		description: 'Time window for the price graph',
		displayOptions: { show: { resource: ['quote'], operation: ['get'] } },
	},
];

const outputProperties: INodeProperties[] = [
	{
		displayName: 'Output',
		name: 'output',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['quote'], operation: ['get'] } },
		options: [
			{
				name: 'Raw',
				value: 'raw',
				description: 'Return every field the API produces',
			},
			{
				name: 'Selected Fields',
				value: 'selected',
				description: 'Choose exactly which fields to return',
			},
			{
				name: 'Simplified',
				value: 'simplified',
				description: 'Return a compact quote with price and movement',
			},
		],
		default: 'simplified',
		description: 'How much data to return',
	},
	{
		displayName: 'Fields to Include',
		name: 'fields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['quote'], operation: ['get'], output: ['selected'] },
		},
		options: [
			{ name: 'Discover More', value: 'discover_more' },
			{ name: 'Financials', value: 'financials' },
			{ name: 'Graph', value: 'graph' },
			{ name: 'Knowledge Graph', value: 'knowledge_graph' },
			{ name: 'Markets', value: 'markets' },
			{ name: 'News Results', value: 'news_results' },
			{ name: 'Search Metadata', value: 'search_metadata' },
			{ name: 'Search Parameters', value: 'search_parameters' },
			{ name: 'Search Timestamp', value: 'search_timestamp' },
			{ name: 'Summary', value: 'summary' },
		],
		default: ['summary', 'graph', 'financials', 'news_results'],
		description: 'Which fields to return when Output is set to Selected Fields',
	},
];

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const properties: INodeProperties[] = [
	...resourceProperties,
	...actorProperties,
	...outputProperties,
	...authenticationProperties,
];
