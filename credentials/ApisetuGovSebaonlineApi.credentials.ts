import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovSebaonlineApi implements ICredentialType {
        name = 'N8nDevApisetuGovSebaonlineApi';

        displayName = 'Apisetu Gov Sebaonline API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovSebaonline/apisetu-gov-sebaonline.svg', dark: 'file:../nodes/ApisetuGovSebaonline/apisetu-gov-sebaonline.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/sebaonline/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/sebaonline/v3',
                        description: 'The base URL of your Apisetu Gov Sebaonline API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
