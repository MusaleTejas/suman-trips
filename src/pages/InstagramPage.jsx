import React, { useState } from 'react';
import { 
  Instagram, Heart, MessageCircle, Share2, Bookmark, ExternalLink, 
  CheckCircle2, Compass, MapPin, Sparkles, Image, Video, UserCheck, Phone, Plus
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';
import InstagramEmbedFrame from '../components/InstagramEmbedFrame';

export default function InstagramPage({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('posts');
  const [selectedPost, setSelectedPost] = useState(null);

  const profileData = {
    username: "suman_trips_7004",
    name: "SUMAN TRIPS • Pune Cab & Travel",
    category: "Travel & Transportation Service",
    postsCount: "128",
    followersCount: "3.8K",
    followingCount: "245",
    bio: [
      "🚖 Making Your Journey Memorable across Maharashtra",
      "📍 Founder & Operator: Vivek Parshuram Katare (Pune)",
      "🚗 Swift Dzire • Ertiga 6+1 • Toyota Innova Crysta",
      "🌟 Pune Darshan • Airport Transfers • Western Ghats • Outstations",
      "📞 Booking Helpline: +91 9096477967 (24/7 Available)"
    ],
    highlights: [
      { id: 1, title: "Pune Darshan", image: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=300&q=80" },
      { id: 2, title: "Our Fleet", image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg" },
      { id: 3, title: "Monsoon Ghats", image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=300&q=80" },
      { id: 4, title: "Happy Clients", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" },
      { id: 5, title: "Lonavala", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80" },
      { id: 6, title: "Konkan Trail", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80" },
    ]
  };

  const instagramPosts = [
    {
      id: "p1",
      type: "image",
      image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
      caption: "Misty roads and breathtaking waterfall stops at Tamhini Ghat! 🌧️🍃 Planning a weekend escape from Pune? Book your sanitized Ertiga or Swift Dzire today with Suman Trips.\n\n📞 Call/WhatsApp: 9096477967\n#SumanTrips #TamhiniGhat #PuneTravel #MonsoonRoadtrip #MaharashtraTourism #TravelDiaries",
      likes: 384,
      comments: 32,
      date: "2 days ago",
      location: "Tamhini Ghat, Maharashtra"
    },
    {
      id: "p2",
      type: "image",
      image: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=800&q=80",
      caption: "Exploring the historic walls of Shaniwar Wada on our full-day Pune Darshan tour! 🚩 Experience Pune’s rich culture, Dagdusheth Ganpati, and Sinhagad Fort with our expert local drivers.\n\n#PuneDarshan #ShaniwarWada #PuneCity #SumanTrips #HeritageTour #IncredibleIndia",
      likes: 512,
      comments: 48,
      date: "4 days ago",
      location: "Shaniwar Wada, Pune"
    },
    {
      id: "p3",
      type: "image",
      image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg",
      caption: "Our sparkling clean Toyota Innova Crysta ready for an early morning outstation journey to Goa! 🌴 Ultimate comfort, plush legroom, and veteran highway driver.\n\n#InnovaCrysta #PuneToGoa #OutstationCab #SumanTrips #SafeTravels #LuxuryCab",
      likes: 429,
      comments: 26,
      date: "1 week ago",
      location: "Pune to Goa Highway"
    },
    {
      id: "p4",
      type: "image",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
      caption: "Fresh strawberries and cool mountain breezes at Mahabaleshwar! 🍓⛰️ Custom 2-day and 3-day holiday packages available starting from Pune.\n\n#Mahabaleshwar #Panchgani #StrawberryFields #SumanTrips #FamilyHoliday #GhatRoads",
      likes: 671,
      comments: 54,
      date: "1 week ago",
      location: "Arthur's Seat, Mahabaleshwar"
    },
    {
      id: "p5",
      type: "image",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/2017_Suzuki_Ertiga_GX_%28front%29%2C_Kemayoran%2C_Central_Jakarta.jpg",
      caption: "Maruti Ertiga (6+1 Seater) - The family favorite for weekend getaways and Ashtavinayak pilgrimages. Dual AC, huge boot space, and verified chauffeurs.\n\n#ErtigaCab #FamilyTravel #PuneCabService #SumanTrips #Ashtavinayak #SafeJourneys",
      likes: 318,
      comments: 19,
      date: "2 weeks ago",
      location: "Pune, Maharashtra"
    },
    {
      id: "p6",
      type: "image",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      caption: "Chikki, clouds, and chai at Lonavala Tiger Point! ☕🌧️ Best rates guaranteed for one-way and round trips from Pune & PCMC.\n\n#Lonavala #Khandala #TigerPoint #SumanTrips #WeekendVibes #PuneTravels",
      likes: 495,
      comments: 38,
      date: "2 weeks ago",
      location: "Tiger Point, Lonavala"
    },
    {
      id: "p7",
      type: "image",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/2020_Suzuki_Dzire.jpg",
      caption: "Punctual 24/7 Airport Drops to Pune Airport (PNQ) and Mumbai International Airport (BOM). Clean Swift Dzire with zero waiting stress.\n\n#AirportCab #PuneAirport #MumbaiAirportTransfer #SumanTrips #PunctualService",
      likes: 276,
      comments: 15,
      date: "3 weeks ago",
      location: "Pune International Airport"
    },
    {
      id: "p8",
      type: "image",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      caption: "Sun, sea, and Konkani seafood along the Alibaug & Kashid coastal route! 🌊 Book your beach weekend with Suman Trips.\n\n#Alibaug #KashidBeach #KonkanDarshan #SumanTrips #BeachRoadTrip #TravelMaharashtra",
      likes: 540,
      comments: 42,
      date: "3 weeks ago",
      location: "Kashid Beach, Alibaug"
    },
    {
      id: "p9",
      type: "image",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      caption: "The majestic heights of Sinhagad Fort! Enjoy piping hot pitla bhakri and kanda bhaji after a comfortable drive with Suman Trips. 🏰\n\n#SinhagadFort #PuneForts #MaharashtraHeritage #SumanTrips #SinhagadTour",
      likes: 622,
      comments: 49,
      date: "1 month ago",
      location: "Sinhagad Fort, Pune"
    }
  ];

  return (
    <div className="space-y-12 py-8 sm:py-12 bg-gray-50/50">
      
      {/* 1. Header Banner */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-3.5 py-1.5 rounded-full border border-pink-200">
          <Instagram className="w-3.5 h-3.5" />
          Official Instagram Feed
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Follow Our Journey on Instagram
        </h1>
        <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto mt-2">
          Real road trips, scenic Maharashtra viewpoints, happy traveler moments, and vehicle updates straight from the field.
        </p>
      </section>

      {/* 2. Instagram Profile Card Container */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm space-y-8">
          
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-10">
            
            {/* Avatar with IG Gradient Ring */}
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 shadow-md shrink-0">
              <div className="p-1 bg-white rounded-full">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white p-2 flex items-center justify-center overflow-hidden border border-amber-200">
                  <img 
                    src={BUSINESS_INFO.logo} 
                    alt="SUMAN TRIPS" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info & Actions */}
            <div className="flex-1 space-y-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-1.5">
                  @{profileData.username}
                  <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px]" title="Verified Travel Operator">
                    ✓
                  </span>
                </h2>

                <div className="flex items-center gap-2">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-90 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Follow</span>
                  </a>

                  <a
                    href={createWhatsAppUrl("Hello Suman Trips! I saw your Instagram profile and would like to inquire about a trip.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 text-green-600" />
                    <span>Message</span>
                  </a>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="flex justify-center sm:justify-start items-center gap-6 sm:gap-8 text-sm">
                <div>
                  <strong className="text-gray-900 font-extrabold">{profileData.postsCount}</strong>{' '}
                  <span className="text-gray-500">posts</span>
                </div>
                <div>
                  <strong className="text-gray-900 font-extrabold">{profileData.followersCount}</strong>{' '}
                  <span className="text-gray-500">followers</span>
                </div>
                <div>
                  <strong className="text-gray-900 font-extrabold">{profileData.followingCount}</strong>{' '}
                  <span className="text-gray-500">following</span>
                </div>
              </div>

              {/* Bio Details */}
              <div className="space-y-1 text-xs sm:text-sm text-gray-800 leading-snug">
                <div className="font-bold text-gray-900">{profileData.name}</div>
                <div className="text-xs text-gray-500 font-medium mb-1">{profileData.category}</div>
                {profileData.bio.map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>

              <div className="pt-1">
                <a
                  href="https://sumantrips.com"
                  className="text-xs font-bold text-brand-700 hover:underline flex items-center gap-1 justify-center sm:justify-start"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>https://sumantrips.com</span>
                </a>
              </div>

            </div>

          </div>

          {/* Live Instagram Embedded Frame */}
          <div className="pt-6 border-t border-gray-100">
            <div className="text-center sm:text-left mb-4">
              <span className="text-xs font-bold text-pink-600 uppercase tracking-wider bg-pink-50 px-2.5 py-1 rounded-md border border-pink-100">
                Live Instagram Profile Frame
              </span>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 mt-1">
                Direct Account Preview (@suman_trips_7004)
              </h3>
            </div>
            
            <div className="max-w-md mx-auto">
              <InstagramEmbedFrame />
            </div>
          </div>

          {/* Story Highlights */}
          <div className="pt-6 border-t border-gray-100">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 text-center sm:text-left">
              Story Highlights
            </h3>
            <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-2 scrollbar-none">
              {profileData.highlights.map((hl) => (
                <div key={hl.id} className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group">
                  <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 group-hover:scale-105 transition-transform">
                    <div className="p-0.5 bg-white rounded-full">
                      <img
                        src={hl.image}
                        alt={hl.title}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-700 group-hover:text-brand-600 truncate max-w-[70px]">
                    {hl.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs Selector */}
          <div className="pt-2 border-t border-gray-100 flex justify-center gap-8 text-xs font-bold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex items-center gap-2 py-3 border-t-2 transition-colors ${
                activeTab === 'posts'
                  ? 'border-gray-900 text-gray-900 font-extrabold'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              <Image className="w-4 h-4" />
              <span>Posts ({instagramPosts.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('reels')}
              className={`flex items-center gap-2 py-3 border-t-2 transition-colors ${
                activeTab === 'reels'
                  ? 'border-gray-900 text-gray-900 font-extrabold'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Reels & Highlights</span>
            </button>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={post.image}
                  alt={post.caption.slice(0, 40)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-6 text-white text-sm font-bold">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-5 h-5 fill-white" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="w-5 h-5 fill-white" />
                    {post.comments}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Follow CTA */}
          <div className="text-center pt-6 border-t border-gray-100 space-y-3">
            <h4 className="text-base font-bold text-gray-900">Want to see daily Maharashtra road updates?</h4>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Follow <strong>@{profileData.username}</strong> on Instagram to catch the latest monsoon ghat scenes, customer trip photos, and exclusive travel deals!
            </p>
            <div>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-90 text-white font-extrabold text-sm shadow-lg transition-all"
              >
                <Instagram className="w-5 h-5" />
                <span>Follow @{profileData.username} on Instagram</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Post Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div 
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedPost(null)}
          />
          <div className="min-h-screen px-4 py-8 flex items-center justify-center relative">
            <div 
              className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl z-10 border border-gray-100 grid grid-cols-1 md:grid-cols-12 animate-scale-up"
              onClick={e => e.stopPropagation()}
            >
              {/* Image side */}
              <div className="md:col-span-6 bg-black flex items-center justify-center min-h-[300px] md:min-h-[460px]">
                <img
                  src={selectedPost.image}
                  alt="Post Detail"
                  className="max-h-[460px] w-full object-cover"
                />
              </div>

              {/* Detail side */}
              <div className="md:col-span-6 p-6 flex flex-col justify-between space-y-4">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-brand-500 text-brand-dark flex items-center justify-center font-black text-xs">
                      ST
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">@{profileData.username}</h4>
                      <p className="text-[10px] text-gray-500">{selectedPost.location}</p>
                    </div>
                  </div>

                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-pink-600 hover:text-pink-700"
                  >
                    Follow
                  </a>
                </div>

                {/* Caption & Comments */}
                <div className="flex-1 overflow-y-auto text-xs text-gray-700 space-y-2 max-h-56 pr-2">
                  <p className="whitespace-pre-line leading-relaxed">{selectedPost.caption}</p>
                  <p className="text-[10px] text-gray-400 pt-2">{selectedPost.date}</p>
                </div>

                {/* Stats & Actions */}
                <div className="pt-3 border-t border-gray-100 space-y-3">
                  <div className="flex items-center justify-between text-gray-700">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-xs font-bold text-red-500">
                        <Heart className="w-4 h-4 fill-red-500" />
                        {selectedPost.likes} Likes
                      </span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-gray-500">
                        <MessageCircle className="w-4 h-4" />
                        {selectedPost.comments} Comments
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedPost(null);
                        onOpenBooking({ destination: selectedPost.location });
                      }}
                      className="flex-1 py-2.5 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-xs rounded-xl transition-all"
                    >
                      Book Cab for This Destination
                    </button>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
