import { Card, CardContent } from './ui/card';
import { Play } from 'lucide-react';

const SuccessVideos = () => {
  const videos = [
    {
      title: "From Dreams to Reality",
      thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "3:45",
      size: "large"
    },
    {
      title: "For Her Grandfather at Home",
      thumbnail: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      duration: "4:12",
      size: "medium"
    },
    {
      title: "He is India's Biggest Matchmaker",
      thumbnail: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      duration: "2:58",
      size: "medium"
    },
    {
      title: "Building Dreams Together",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "5:32",
      size: "large"
    },
    {
      title: "Graduation Success Story",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      duration: "3:28",
      size: "large"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header Section */}
        <div className="text-left mb-16 max-w-4xl">
          <p className="text-sm text-gray-500 mb-2 font-medium">In the Spotlight</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8">
            Every Dream Has{' '}
            <span className="text-blue-600">a Story</span>
          </h1>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {videos.map((video, index) => (
            <Card 
              key={index} 
              className={`overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer border-0 shadow-md ${
                video.size === 'large' ? 'md:col-span-1 lg:row-span-2' : ''
              }`}
            >
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={video.thumbnail}
                    alt={video.title}
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                      video.size === 'large' ? 'h-64 lg:h-96' : 'h-48'
                    }`}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Play className="w-6 h-6 lg:w-8 lg:h-8 text-gray-800 fill-current ml-1" />
                    </div>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium">
                    {video.duration}
                  </div>
                  
                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold text-sm lg:text-base leading-tight">
                      {video.title}
                    </h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Browse More Button */}
        <div className="text-right mt-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
            Browse Success Stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessVideos;
