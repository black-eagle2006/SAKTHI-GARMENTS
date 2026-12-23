import React from 'react';
import { ProductCategorySection as SectionType } from '../../data/productsData';
import { ProductCard } from './ProductCard';

interface ProductCategorySectionProps {
  section: SectionType;
}

export const ProductCategorySection: React.FC<ProductCategorySectionProps> = ({ section }) => {
  return (
    <section id={section.sectionAnchor} className="mb-10 sm:mb-14 scroll-mt-36">
      {/* Category Section Breadcrumb Heading (Image 1 reference) */}
      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2 mb-5">
        <h3 className="font-poppins text-xs sm:text-[13px] font-semibold tracking-wider text-[#171717] uppercase">
          <span className="text-[#666666]">{section.categoryGroup} &gt;</span>{' '}
          <span className="text-[#06110C] font-bold">{section.subcategory}</span>
        </h3>
        <span className="text-[11px] text-[#A3A3A3] font-normal tracking-normal">
          {section.productCount} {section.productCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Landscape Multi-Column Grid on Laptop / 2-Column Portrait Grid on Phone */}
      <div className="grid grid-cols-2 sm:grid-cols-3 laptop:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-4 sm:gap-x-6 gap-y-6 sm:gap-y-8 w-full">
        {section.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductCategorySection;
