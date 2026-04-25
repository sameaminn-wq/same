'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getPropertyById, getUserById } from '@/lib/data';
import { formatPrice, propertyTypeLabels, propertyStatusLabels, listingTypeLabels } from '@/lib/utils';
import {
  MapPin, BedDouble, Bath, Maximize, Calendar, Building2, Car, Sofa,
  Eye, Phone, Mail, ArrowRight, ChevronLeft, ChevronRight, Share2, Heart,
} from 'lucide-react';

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const property = getPropertyById(id);
  const [activeImage, setActiveImage] = useState(0);
  const [showContact, setShowContact] = useState(false);

  if (!property) {
    return (
      <>
        <Header />
        <main className="pt-32 pb-20 min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 text-center py-20">
            <h1 className="text-2xl font-bold text-gray-700">العقار غير موجود</h1>
            <Link href="/properties" className="btn-primary mt-6 inline-block">
              العودة للعقارات
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const agent = getUserById(property.agentId);

  const statusColors: Record<string, string> = {
    available: 'bg-green-500',
    sold: 'bg-red-500',
    rented: 'bg-blue-500',
    reserved: 'bg-yellow-500',
  };

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-500">الرئيسية</Link>
            <ChevronLeft className="w-4 h-4" />
            <Link href="/properties" className="hover:text-primary-500">العقارات</Link>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{property.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6">
                <div className="relative h-[400px] md:h-[500px]">
                  <Image
                    src={property.images[activeImage]}
                    alt={property.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImage((prev) => (prev > 0 ? prev - 1 : property.images.length - 1))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80
                                 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setActiveImage((prev) => (prev < property.images.length - 1 ? prev + 1 : 0))}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80
                                 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="bg-accent-400 text-primary-900 px-3 py-1 rounded-full text-xs font-bold">
                      {listingTypeLabels[property.listingType]}
                    </span>
                    <span className={`${statusColors[property.status]} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                      {propertyStatusLabels[property.status]}
                    </span>
                  </div>

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center
                                     hover:bg-white transition-colors">
                      <Heart className="w-5 h-5 text-gray-700" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center
                                     hover:bg-white transition-colors">
                      <Share2 className="w-5 h-5 text-gray-700" />
                    </button>
                  </div>
                </div>

                {property.images.length > 1 && (
                  <div className="flex gap-2 p-4">
                    {property.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(idx)}
                        className={`relative w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                          idx === activeImage ? 'border-primary-500' : 'border-transparent'
                        }`}
                      >
                        <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-black text-gray-900">{property.title}</h1>
                    <div className="flex items-center gap-1.5 text-gray-500 mt-2">
                      <MapPin className="w-4 h-4 text-primary-500" />
                      <span>{property.address}</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-2xl md:text-3xl font-black text-primary-500">
                      {formatPrice(property.price)}
                    </p>
                    {property.listingType === 'rent' && (
                      <p className="text-sm text-gray-500">سنوياً</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-gray-100">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                        <BedDouble className="w-5 h-5 text-primary-500" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">غرف النوم</p>
                        <p className="font-bold">{property.bedrooms}</p>
                      </div>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                        <Bath className="w-5 h-5 text-primary-500" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">الحمامات</p>
                        <p className="font-bold">{property.bathrooms}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                      <Maximize className="w-5 h-5 text-primary-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">المساحة</p>
                      <p className="font-bold">{property.area} م²</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-primary-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">النوع</p>
                      <p className="font-bold">{propertyTypeLabels[property.type]}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">الوصف</h3>
                  <p className="text-gray-600 leading-relaxed">{property.description}</p>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">المميزات</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-gray-600 text-sm bg-gray-50 rounded-lg px-3 py-2"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                        {feature}
                      </div>
                    ))}
                    {property.parking && (
                      <div className="flex items-center gap-2 text-gray-600 text-sm bg-gray-50 rounded-lg px-3 py-2">
                        <Car className="w-4 h-4 text-accent-500" />
                        مواقف سيارات
                      </div>
                    )}
                    {property.furnished && (
                      <div className="flex items-center gap-2 text-gray-600 text-sm bg-gray-50 rounded-lg px-3 py-2">
                        <Sofa className="w-4 h-4 text-accent-500" />
                        مفروش
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {property.yearBuilt && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">سنة البناء</p>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary-500" />
                        <span className="font-bold">{property.yearBuilt}</span>
                      </div>
                    </div>
                  )}
                  {property.floor && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">الطابق</p>
                      <p className="font-bold">{property.floor} من {property.totalFloors}</p>
                    </div>
                  )}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">المشاهدات</p>
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-primary-500" />
                      <span className="font-bold">{property.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-md p-6 sticky top-36">
                <h3 className="text-lg font-bold text-gray-900 mb-4">الوكيل العقاري</h3>
                {agent && (
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                    <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-primary-500 font-bold text-lg">{agent.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{agent.name}</p>
                      <p className="text-sm text-gray-500">{agent.department}</p>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setShowContact(!showContact)}
                  className="btn-primary w-full mb-3 flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  اتصل الآن
                </button>

                {showContact && agent && (
                  <div className="bg-primary-50 rounded-xl p-4 mb-3 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-primary-500" />
                      <span dir="ltr">{agent.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-primary-500" />
                      <span>{agent.email}</span>
                    </div>
                  </div>
                )}

                <Link href="/contact" className="btn-outline w-full flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  أرسل رسالة
                </Link>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-3">ملخص العقار</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">الرقم المرجعي</span>
                      <span className="font-bold">AQ-{property.id.padStart(4, '0')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">النوع</span>
                      <span className="font-bold">{propertyTypeLabels[property.type]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">العرض</span>
                      <span className="font-bold">{listingTypeLabels[property.listingType]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">المدينة</span>
                      <span className="font-bold">{property.city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">المساحة</span>
                      <span className="font-bold">{property.area} م²</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/properties"
                  className="flex items-center justify-center gap-2 text-primary-500 font-medium mt-6
                           hover:gap-3 transition-all text-sm"
                >
                  <ArrowRight className="w-4 h-4" />
                  العودة لجميع العقارات
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
