import Link from 'next/link';
import Image from 'next/image';
import { MapPin, BedDouble, Bath, Maximize, Eye } from 'lucide-react';
import { Property } from '@/types';
import { formatPrice, propertyTypeLabels, listingTypeLabels, propertyStatusLabels } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const statusColors: Record<string, string> = {
    available: 'bg-green-500',
    sold: 'bg-red-500',
    rented: 'bg-blue-500',
    reserved: 'bg-yellow-500',
  };

  return (
    <Link href={`/properties/${property.id}`} className="card group overflow-hidden block">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute top-4 right-4 flex items-center gap-2">
          <span className="bg-accent-400 text-primary-900 px-3 py-1 rounded-full text-xs font-bold">
            {listingTypeLabels[property.listingType]}
          </span>
          <span className={`${statusColors[property.status]} text-white px-3 py-1 rounded-full text-xs font-bold`}>
            {propertyStatusLabels[property.status]}
          </span>
        </div>

        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white px-2.5 py-1
                      rounded-full text-xs flex items-center gap-1">
          <Eye className="w-3.5 h-3.5" />
          {property.views}
        </div>

        <div className="absolute bottom-4 right-4">
          <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
            {propertyTypeLabels[property.type]}
          </span>
        </div>

        <div className="absolute bottom-4 left-4">
          <p className="text-white font-bold text-lg">
            {formatPrice(property.price)}
            {property.listingType === 'rent' && <span className="text-xs font-normal opacity-80"> / سنوياً</span>}
          </p>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors line-clamp-1">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
          <MapPin className="w-4 h-4 text-primary-500" />
          <span>{property.location}، {property.city}</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5 text-gray-600">
              <BedDouble className="w-4 h-4 text-accent-500" />
              <span className="text-sm">{property.bedrooms} غرف</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1.5 text-gray-600">
              <Bath className="w-4 h-4 text-accent-500" />
              <span className="text-sm">{property.bathrooms} حمام</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-gray-600">
            <Maximize className="w-4 h-4 text-accent-500" />
            <span className="text-sm">{property.area} م²</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
