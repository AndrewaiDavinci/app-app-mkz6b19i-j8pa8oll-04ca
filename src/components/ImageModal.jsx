import React, { useEffect } from 'react';

function ImageModal({ image, onClose }) {
  // ESC 키로 모달 닫기
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // 스크롤 방지
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      {/* 모달 컨테이너 */}
      <div 
        className="relative max-w-5xl max-h-[90vh] w-full bg-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-colors duration-200 backdrop-blur-sm"
          aria-label="모달 닫기"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>

        {/* 이미지 영역 */}
        <div className="relative">
          <img
            src={image.src}
            alt={image.title}
            className="w-full max-h-[60vh] object-contain bg-slate-900"
            loading="eager"
          />
          
          {/* 그라데이션 오버레이 */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-800 to-transparent"></div>
        </div>

        {/* 정보 영역 */}
        <div className="p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-100 mb-3">
                {image.title}
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                {image.description}
              </p>
            </div>
            
            {/* 액션 버튼들 */}
            <div className="flex gap-3">
              <button
                onClick={() => window.open(image.src, '_blank')}
                className="px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors duration-200 font-medium"
              >
                원본 보기
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200 font-medium border border-slate-600"
              >
                닫기
              </button>
            </div>
          </div>

          {/* 추가 정보 */}
          <div className="mt-6 pt-6 border-t border-slate-600/50">
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
                지브리 갤러리
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                마법의 순간
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageModal;