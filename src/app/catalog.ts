export interface Product {
	id: string;
	name: string;
	type: string;
	price: number;
	image: string;
	alt: string | null;
	description: string | null;
	featured?: boolean;
}

export const PRODUCTS: Product[] = [
	{
		id: 'akoril-herbal-capsule',
		name: 'Arkoril Herbal Capsule',
		type: 'Herbal supplement',
		price: 25000,
		image: '/Akoril Herbal Capsule.jpeg',
		alt: 'Arkoril Herbal Capsule',
		description: 'A botanical capsule blend.',
		featured: true,
	},
	{
		id: 'morvia-herbal-capsule',
		name: 'Morvia Herbal Capsule',
		type: 'Herbal supplement',
		price: 25000,
		image: '/Morvia Herbal Capsule.jpeg',
		alt: 'Morvia Herbal Capsule',
		description: 'A botanical capsule blend.',
	},
	{
		id: 'phyto-gold-tea',
		name: 'Phyto Gold Tea',
		type: 'Botanical infusion',
		price: 8500,
		image: '/Phyto Gold tea.jpeg',
		alt: 'Phyto Gold tea',
		description: 'A herbal botanical infusion.',
	},
];

export const formatPrice = (value: number): string =>
	new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(value);
