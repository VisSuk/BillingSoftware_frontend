
import { Provider } from '../types';

const INITIAL_PROVIDERS: Provider[] = [
  {
    id: '1',
    name: 'Innovate Inc.',
    address: '123 Innovation Drive, Tech City, 12345',
    contactPerson: 'Jane Doe',
    email: 'jane.doe@innovate.com',
    phone: '555-0101',
    status: 'Active',
    logo: 'https://picsum.photos/seed/innovate/120/120',
    memberSince: '2023-01-12',
  },
  {
    id: '2',
    name: 'FitZone Gym',
    address: '456 Fitness Avenue, Wellness Town, 54321',
    contactPerson: 'Mike Ross',
    email: 'mike.ross@fitzone.com',
    phone: '555-0202',
    status: 'Paused',
    logo: 'https://picsum.photos/seed/fitzone/120/120',
    memberSince: '2023-05-20',
  },
  {
    id: '3',
    name: 'GreenField Turf',
    address: '789 Sporty Lane, Fieldsville, 67890',
    contactPerson: 'Rachel Zane',
    email: 'rachel.zane@greenfield.com',
    phone: '555-0303',
    status: 'Canceled',
    logo: 'https://picsum.photos/seed/turf/120/120',
    memberSince: '2023-11-05',
  },
  {
    id: '4',
    name: 'TechFlow Solutions',
    address: '101 Binary Blvd, Silicon Valley, 94000',
    contactPerson: 'Harvey Specter',
    email: 'harvey@techflow.com',
    phone: '555-0404',
    status: 'Active',
    logo: 'https://picsum.photos/seed/techflow/120/120',
    memberSince: '2024-01-15',
  },
  {
    id: '5',
    name: 'CloudScale Systems',
    address: '202 Stratos Way, Denver, 80202',
    contactPerson: 'Donna Paulsen',
    email: 'donna@cloudscale.net',
    phone: '555-0505',
    status: 'Active',
    logo: 'https://picsum.photos/seed/cloud/120/120',
    memberSince: '2024-02-10',
  },
  {
    id: '6',
    name: 'SecureNet Cyber',
    address: '303 Firewall Rd, Austin, 73301',
    contactPerson: 'Louis Litt',
    email: 'louis@securenet.io',
    phone: '555-0606',
    status: 'Active',
    logo: 'https://picsum.photos/seed/secure/120/120',
    memberSince: '2024-03-01',
  },
  {
    id: '7',
    name: 'Apex Marketing',
    address: '404 Conversion St, New York, 10001',
    contactPerson: 'Jessica Pearson',
    email: 'jessica@apex.com',
    phone: '555-0707',
    status: 'Paused',
    logo: 'https://picsum.photos/seed/apex/120/120',
    memberSince: '2024-03-12',
  },
  {
    id: '8',
    name: 'Lumina Media',
    address: '505 Creative Ave, Los Angeles, 90001',
    contactPerson: 'Samantha Wheeler',
    email: 'sam@lumina.tv',
    phone: '555-0808',
    status: 'Active',
    logo: 'https://picsum.photos/seed/lumina/120/120',
    memberSince: '2024-04-05',
  },
  {
    id: '9',
    name: 'Velocity Logistics',
    address: '606 Rapid Lane, Chicago, 60601',
    contactPerson: 'Alex Williams',
    email: 'alex@velocity.com',
    phone: '555-0909',
    status: 'Active',
    logo: 'https://picsum.photos/seed/velocity/120/120',
    memberSince: '2024-04-20',
  },
  {
    id: '10',
    name: 'Global Reach Inc.',
    address: '707 Network Circle, London, UK',
    contactPerson: 'Katrina Bennett',
    email: 'katrina@globalreach.com',
    phone: '555-1010',
    status: 'Active',
    logo: 'https://picsum.photos/seed/global/120/120',
    memberSince: '2024-05-01',
  },
  {
    id: '11',
    name: 'Titanium Labs',
    address: '808 Element Way, Seattle, 98101',
    contactPerson: 'Robert Zane',
    email: 'robert@titanium.labs',
    phone: '555-1111',
    status: 'Active',
    logo: 'https://picsum.photos/seed/titanium/120/120',
    memberSince: '2024-05-15',
  },
  {
    id: '12',
    name: 'Zenith Consulting',
    address: '909 Peak Summit, Zurich, CH',
    contactPerson: 'Gretchen Bodinski',
    email: 'gretchen@zenith.ch',
    phone: '555-1212',
    status: 'Active',
    logo: 'https://picsum.photos/seed/zenith/120/120',
    memberSince: '2024-06-01',
  },
];

let providersStore = [...INITIAL_PROVIDERS];

export const providerService = {
  getAll: (): Provider[] => {
    return providersStore;
  },
  getById: (id: string): Provider | undefined => {
    return providersStore.find(p => p.id === id);
  },
  add: (provider: Omit<Provider, 'id' | 'logo' | 'status' | 'memberSince'> & { logo?: string }): Provider => {
    const newProvider: Provider = {
      ...provider,
      id: Math.random().toString(36).substr(2, 9),
      logo: provider.logo || `https://picsum.photos/seed/${provider.name}/120/120`,
      status: 'Active',
      memberSince: new Date().toISOString().split('T')[0],
    };
    providersStore = [newProvider, ...providersStore];
    return newProvider;
  }
};
