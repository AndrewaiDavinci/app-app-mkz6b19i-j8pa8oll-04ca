import React from 'react';

function GalleryGrid({ images, onImageClick }) {
  if (!images || images.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-400 text-lg">표시할 이미지가 없습니다</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image) => (
        <div
          key={image.id}
          className="group relative bg-slate-700/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] cursor-pointer border border-slate-600/30"
          onClick={() => onImageClick(image)}
        >
          {/* 이미지 컨테이너 */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            
            {/* 호버 오버레이 */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {image.title}
                  </h3>
                  <p className="text-slate-200 text-sm leading-relaxed">
                    {image.description}
                  </p>
                </div>
              </div>
            </div>

            {/* 클릭 힌트 */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                <svg 
                  className="w-5 h-5 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" 
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* 카드 정보 */}
          <div className="p-5">
            <h3 className="text-lg font-semibold text-slate-100 mb-2 group-hover:text-slate-200 transition-colors">
              {image.title}
            </h3>
            <p className="text-slate-400 text-sm line-clamp-2">
              {image.description}
            </p>
          </div>

          {/* 반짝이는 효과 */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        </div>
      ))}
    </div>
  );
}

export default GalleryGrid;