export type ClientSector = 'manufacturing' | 'financial-services' | 'education' | 'partner';

// aspect = trimmed logo width / height. short = caption name.
// scale/darkTile are no longer used by the clients rail but kept so other code keeps compiling.
export type Client = {
  name: string;
  short: string;
  logo: string;
  aspect: number;
  sector: ClientSector;
  scale?: number;
  darkTile?: boolean;
};

export const clientGroups: { sector: ClientSector; label: string }[] = [
  { sector: 'manufacturing', label: 'Manufacturing' },
  { sector: 'financial-services', label: 'Financial services' },
  { sector: 'education', label: 'Education' },
  { sector: 'partner', label: 'Partners' },
];

export const clients: Client[] = [
  { name: 'Action Construction Equipment (ACE)', short: 'ACE', logo: '/client_logos/trimmed/ace.png', aspect: 2.41, sector: 'manufacturing' },
  { name: 'JCB', short: 'JCB', logo: '/client_logos/trimmed/jcb.png', aspect: 2.6, sector: 'manufacturing' },
  { name: 'Saket Metal', short: 'Saket Metal', logo: '/client_logos/trimmed/saket_metal.png', aspect: 0.99, sector: 'manufacturing' },
  { name: 'Definedge Securities', short: 'Definedge', logo: '/client_logos/trimmed/definedge.png', aspect: 4.43, sector: 'financial-services' },
  { name: 'Indira Securities', short: 'Indira Securities', logo: '/client_logos/trimmed/indira-securities-pvt-ltd.png', aspect: 1.85, sector: 'financial-services' },
  { name: 'VIPS University', short: 'VIPS', logo: '/client_logos/trimmed/vips.png', aspect: 1.17, sector: 'education' },
  { name: 'IIIT Delhi Incubation Centre', short: 'IIIT Delhi IC', logo: '/client_logos/trimmed/iiitd_ic.png', aspect: 4.56, sector: 'education' },
  { name: 'Prakhar Group', short: 'Prakhar', logo: '/client_logos/trimmed/prakhar.png', aspect: 2.04, sector: 'partner' },
  { name: 'Digitech Solutions', short: 'Digitech', logo: '/client_logos/trimmed/Digitech.png', aspect: 0.87, sector: 'partner' },
  { name: 'Nexgen', short: 'Nexgen', logo: '/client_logos/trimmed/nexgen.png', aspect: 1.4, sector: 'partner' },
];

export const clientsBySector = (sector: ClientSector): Client[] => clients.filter(client => client.sector === sector);
