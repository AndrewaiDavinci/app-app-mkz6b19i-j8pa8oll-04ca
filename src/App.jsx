import React, { useState } from 'react';
import GalleryGrid from './components/GalleryGrid';
import ImageModal from './components/ImageModal';

// 갤러리 이미지 데이터
const galleryImages = [
  {
    id: 1,
    src: '/assets/asset.png',
    title: '어린왕자와 친구들',
    description: '별빛 아래에서 만난 소중한 친구들과의 이야기'
  },
  {
    id: 2,
    src: '/assets/asset_1.png',
    title: '꿈꾸는 강아지',
    description: '구름 위에서 꿈을 꾸는 작은 강아지'
  },
  {
    id: 3,
    src: '/assets/asset_2.png',
    title: '마법의 정원',
    description: '신비로운 꽃들이 피어나는 환상의 정원'
  },
  {
    id: 4,
    src: '/assets/asset_3.png',
    title: '달빛 산책',
    description: '달빛이 비추는 길을 따라 걷는 여행'
  },
  {
    id: 5,
    src: '/assets/asset_4.png',
    title: '별의 왕자',
    description: '작은 행성에서 온 왕자님의 모험'
  }
];

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600">
      {/* 헤더 */}
      <header className="relative overflow-hidden bg-slate-800/90 backdrop-blur-sm border-b border-slate-600/50">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800/50 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-100 mb-4 tracking-tight">
              지브리 갤러리
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              어린왕자와 함께하는 마법같은 여행
            </p>
            <div className="mt-6 w-24 h-1 bg-gradient-to-r from-slate-400 to-slate-600 mx-auto rounded-full"></div>
          </div>
        </div>
      </header>

      {/* 메인 갤러리 */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-100 mb-3">
            마법의 순간들
          </h2>
          <p className="text-slate-300 text-lg">
            {galleryImages.length}개의 아름다운 이야기가 기다리고 있어요
          </p>
        </div>

        <GalleryGrid 
          images={galleryImages} 
          onImageClick={openModal}
        />
      </main>

      {/* 푸터 */}
      <footer className="bg-slate-800/50 backdrop-blur-sm border-t border-slate-600/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 지브리 갤러리. 모든 순간이 소중한 추억이 됩니다.
          </p>
        </div>
      </footer>

      {/* 이미지 모달 */}
      {selectedImage && (
        <ImageModal 
          image={selectedImage} 
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;