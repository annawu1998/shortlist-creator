import React, { useState } from 'react';
import {
  Search, Filter, ChevronDown, MoreHorizontal, Star,
  FolderOpen, UserPlus, CheckSquare, ArrowUpDown, Tag,
  LayoutDashboard, Users, Video, Calendar, Settings, PlayCircle, X, Plus
} from 'lucide-react';

export default function AppEn() {
  // Sidebar navigation state
  const [activeNav, setActiveNav] = useState('starred');
  // Selected creators state
  const [selectedCreators, setSelectedCreators] = useState([]);

  // Filter states
  const [filterCreator, setFilterCreator] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [filterStartDate, setFilterStartDate] = useState('');
  const [filterEndDate, setFilterEndDate] = useState('');

  // Tag modal state
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  // Tag search
  const [tagSearch, setTagSearch] = useState('');
  // Selected tags
  const [selectedTags, setSelectedTags] = useState([]);

  // Tag groups data
  const tagGroups = [
    {
      id: 1,
      name: 'Brand',
      tags: ['Nestle', 'Unilever', 'P&G', 'Colgate', 'L\'Oréal']
    },
    {
      id: 2,
      name: 'Campaign',
      tags: ['In-House', 'Summer Sale', 'Q3 Promo', 'New Launch', 'Flash Sale']
    },
    {
      id: 3,
      name: 'Quality',
      tags: ['High Quality', 'Fast Responder', 'Good Communication', 'Professional']
    },
    {
      id: 4,
      name: 'Category',
      tags: ['Beauty', 'Fashion', 'Food', 'Tech', 'Lifestyle']
    }
  ];

  // Filter tag groups
  const filteredTagGroups = tagGroups.map(group => ({
    ...group,
    tags: group.tags.filter(tag => tag.toLowerCase().includes(tagSearch.toLowerCase()))
  })).filter(group => group.tags.length > 0);

  // Toggle tag selection
  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Clear all tags
  const clearAllTags = () => {
    setSelectedTags([]);
  };

  // Handle follow-up click
  const handleFollowUp = (creatorId) => {
    setSelectedCreators([creatorId]);
    setIsTagModalOpen(true);
  };

  // Mock creator data (18 columns)
  const creators = [
    {
      id: '1',
      name: 'Cấm Duyên',
      username: '19022001b',
      platform: 'TikTok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Duyen',
      bio: 'Sharing daily life, home decoration enthusiast',
      category: 'Home Supplies',
      country: 'Vietnam',
      contentType: 'Short Video',
      followers: '844',
      followerGender: '65% F / 35% M',
      likes: '38.2K',
      videoEngagement: '4.5%',
      liveEngagement: '6.2%',
      avgViewVideo: '12.5K',
      avgViewLive: '8.3K',
      avgCommission: '15%',
      gmv: '$2,450',
      itemsSold: '156',
      gpm: '$2.90',
      gmvPerCustomer: '$15.70',
      avgGmvRange: '$10-25',
      starredDate: '2026-03-20',
      tags: ['High Quality', 'Cooperative']
    },
    {
      id: '2',
      name: 'Bông Nguyễn H',
      username: 'bongnguyen113',
      platform: 'TikTok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bong',
      bio: 'Beauty tutorials | Product reviews | Skincare expert',
      category: 'Beauty & Personal Care',
      country: 'Vietnam',
      contentType: 'Live Stream',
      followers: '12.5K',
      followerGender: '78% F / 22% M',
      likes: '156.8K',
      videoEngagement: '6.2%',
      liveEngagement: '9.8%',
      avgViewVideo: '45.2K',
      avgViewLive: '32.1K',
      avgCommission: '20%',
      gmv: '$15,680',
      itemsSold: '892',
      gpm: '$12.54',
      gmvPerCustomer: '$17.58',
      avgGmvRange: '$12-30',
      starredDate: '2026-03-18',
      tags: ['Strong Sales']
    },
    {
      id: '3',
      name: 'mariella_mayeee',
      username: 'mariella_mayeee',
      platform: 'TikTok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mariella',
      bio: 'Travel blogger, luggage recommendation expert',
      category: 'Luggage & Bags',
      country: 'Philippines',
      contentType: 'Short Video',
      followers: '5.2K',
      followerGender: '55% F / 45% M',
      likes: '28.6K',
      videoEngagement: '3.1%',
      liveEngagement: '4.5%',
      avgViewVideo: '8.9K',
      avgViewLive: '5.2K',
      avgCommission: '12%',
      gmv: '$3,210',
      itemsSold: '234',
      gpm: '$6.17',
      gmvPerCustomer: '$13.72',
      avgGmvRange: '$8-20',
      starredDate: '2026-03-15',
      tags: ['Value for Money']
    },
    {
      id: '4',
      name: 'Mẹ 3 Con',
      username: 'hue1990',
      platform: 'TikTok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me3Con',
      bio: 'Mom of 3, sharing parenting and home essentials',
      category: 'Textiles',
      country: 'Vietnam',
      contentType: 'Live Stream',
      followers: '45.1K',
      followerGender: '82% F / 18% M',
      likes: '892.5K',
      videoEngagement: '8.9%',
      liveEngagement: '15.2%',
      avgViewVideo: '125.6K',
      avgViewLive: '98.4K',
      avgCommission: '18%',
      gmv: '$68,920',
      itemsSold: '3,456',
      gpm: '$15.28',
      gmvPerCustomer: '$19.95',
      avgGmvRange: '$15-35',
      starredDate: '2026-03-10',
      tags: ['Mom Group', 'Hit Maker']
    },
    {
      id: '5',
      name: 'Tech Reviewer',
      username: 'techguru_id',
      platform: 'TikTok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tech',
      bio: 'Digital product reviews, 3C enthusiast',
      category: 'Electronics',
      country: 'Indonesia',
      contentType: 'Short Video',
      followers: '28.9K',
      followerGender: '72% M / 28% F',
      likes: '412.3K',
      videoEngagement: '5.4%',
      liveEngagement: '7.1%',
      avgViewVideo: '68.4K',
      avgViewLive: '42.5K',
      avgCommission: '10%',
      gmv: '$25,680',
      itemsSold: '1,234',
      gpm: '$8.89',
      gmvPerCustomer: '$20.81',
      avgGmvRange: '$18-40',
      starredDate: '2026-03-08',
      tags: ['Tech Reviews', '3C']
    },
    {
      id: '6',
      name: 'Foodie Lisa',
      username: 'lisacooks_th',
      platform: 'TikTok',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
      bio: 'Thai food blogger, loves cooking',
      category: 'Food & Beverage',
      country: 'Thailand',
      contentType: 'Live Stream',
      followers: '18.6K',
      followerGender: '60% F / 40% M',
      likes: '298.7K',
      videoEngagement: '7.2%',
      liveEngagement: '11.5%',
      avgViewVideo: '52.3K',
      avgViewLive: '78.9K',
      avgCommission: '22%',
      gmv: '$42,150',
      itemsSold: '2,567',
      gpm: '$22.66',
      gmvPerCustomer: '$16.42',
      avgGmvRange: '$10-25',
      starredDate: '2026-03-05',
      tags: ['Food', 'Cooking']
    }
  ];

  // Filter creators
  const filteredCreators = creators.filter(creator => {
    const matchCreator = !filterCreator ||
      creator.name.toLowerCase().includes(filterCreator.toLowerCase()) ||
      creator.username.toLowerCase().includes(filterCreator.toLowerCase());

    const matchTag = !filterTag ||
      creator.tags.some(tag => tag.toLowerCase().includes(filterTag.toLowerCase()));

    const matchStartDate = !filterStartDate || creator.starredDate >= filterStartDate;
    const matchEndDate = !filterEndDate || creator.starredDate <= filterEndDate;

    return matchCreator && matchTag && matchStartDate && matchEndDate;
  });

  // Handle select all
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedCreators(filteredCreators.map(c => c.id));
    } else {
      setSelectedCreators([]);
    }
  };

  // Handle single selection
  const handleSelectOne = (e, id) => {
    if (e.target.checked) {
      setSelectedCreators([...selectedCreators, id]);
    } else {
      setSelectedCreators(selectedCreators.filter(creatorId => creatorId !== id));
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full overflow-y-auto">
        <div className="p-4 flex items-center space-x-2 border-b border-gray-100">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="font-bold text-xl tracking-tight text-gray-900">SeekArk</span>
        </div>

        <div className="p-4 flex-1">
          <div className="space-y-1 mb-6">
            <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <NavItem icon={<Video size={18} />} label="Live Schedule" />
          </div>

          <div className="mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider px-3">Find Creators</div>
          <div className="space-y-1 mb-6">
            <NavItem icon={<Search size={18} />} label="Creator Search" />
            <NavItem icon={<Users size={18} />} label="Creator Pool" />
            <NavItem
              icon={<Star size={18} className={activeNav === 'starred' ? 'fill-orange-500 text-orange-500' : ''} />}
              label="Starred"
              active={activeNav === 'starred'}
              onClick={() => setActiveNav('starred')}
            />
          </div>

          <div className="mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider px-3">Project Management</div>
          <div className="space-y-1">
            <NavItem icon={<Calendar size={18} />} label="Campaigns" />
            <NavItem icon={<Settings size={18} />} label="Settings" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">

        {/* Header */}
        <header className="bg-white px-8 py-5 flex justify-between items-center z-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              Starred Creators
              <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{creators.length} creators</span>
            </h1>
            <p className="text-sm text-gray-500 mt-1">Manage your starred creators and easily follow up on new campaigns.</p>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="px-8 py-4 bg-white border-y border-gray-200 flex gap-6 items-end z-10 shadow-sm">

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500">Search Creator</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search name or username..."
                value={filterCreator}
                onChange={(e) => setFilterCreator(e.target.value)}
                className="pl-9 pr-4 py-2 w-56 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500">Tag Contains</label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Enter tag name..."
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                className="pl-9 pr-4 py-2 w-48 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500">Star Date</label>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={filterStartDate}
                onChange={(e) => setFilterStartDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-600"
              />
              <span className="text-gray-400">-</span>
              <input
                type="date"
                value={filterEndDate}
                onChange={(e) => setFilterEndDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-600"
              />
            </div>
          </div>

          {(filterCreator || filterTag || filterStartDate || filterEndDate) && (
            <button
              onClick={() => {
                setFilterCreator('');
                setFilterTag('');
                setFilterStartDate('');
                setFilterEndDate('');
              }}
              className="mb-1.5 text-sm text-gray-400 hover:text-orange-500 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Batch Action Bar */}
        {selectedCreators.length > 0 && (
          <div className="absolute top-[170px] left-1/2 -translate-x-1/2 z-20 bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-6 animate-in slide-in-from-top-4 fade-in duration-200">
            <span className="text-sm font-medium">{selectedCreators.length} creators selected</span>
            <div className="w-px h-4 bg-gray-700"></div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsTagModalOpen(true)}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
              >
                <PlayCircle size={16} />
                Follow Up
              </button>
              <button className="flex items-center gap-2 text-gray-300 hover:text-red-400 hover:bg-gray-800 px-4 py-1.5 rounded-full text-sm transition-colors">
                <X size={16} />
                Unstar
              </button>
            </div>
          </div>
        )}

        {/* Creator List */}
        <div className="flex-1 overflow-auto bg-white p-6">
          <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1400px]">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wider">
                <th className="pb-3 px-2 w-10 text-center">
                  <input
                    type="checkbox"
                    className="rounded text-orange-500 focus:ring-orange-500 w-4 h-4 cursor-pointer"
                    checked={selectedCreators.length === filteredCreators.length && filteredCreators.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="pb-3 px-2 font-medium min-w-[160px]">Creator</th>
                <th className="pb-3 px-2 font-medium min-w-[120px]">Bio</th>
                <th className="pb-3 px-2 font-medium min-w-[100px]">Category</th>
                <th className="pb-3 px-2 font-medium min-w-[70px]">Country</th>
                <th className="pb-3 px-2 font-medium min-w-[90px]">Content Type</th>
                <th className="pb-3 px-2 font-medium cursor-pointer hover:text-gray-700 min-w-[70px]">
                  <div className="flex items-center gap-1">Followers <ArrowUpDown size={12} /></div>
                </th>
                <th className="pb-3 px-2 font-medium min-w-[80px]">Gender</th>
                <th className="pb-3 px-2 font-medium min-w-[70px]">Likes</th>
                <th className="pb-3 px-2 font-medium min-w-[80px]">Video ER</th>
                <th className="pb-3 px-2 font-medium min-w-[80px]">LIVE ER</th>
                <th className="pb-3 px-2 font-medium min-w-[90px]">Avg View/Video</th>
                <th className="pb-3 px-2 font-medium min-w-[90px]">Avg View/LIVE</th>
                <th className="pb-3 px-2 font-medium min-w-[80px]">Avg Comm.</th>
                <th className="pb-3 px-2 font-medium min-w-[70px]">GMV</th>
                <th className="pb-3 px-2 font-medium min-w-[70px]">Items Sold</th>
                <th className="pb-3 px-2 font-medium min-w-[70px]">GPM</th>
                <th className="pb-3 px-2 font-medium min-w-[80px]">GMV/Cust</th>
                <th className="pb-3 px-2 font-medium min-w-[80px]">Avg GMV/Buyer</th>
                <th className="pb-3 px-2 font-medium min-w-[100px]">Tags</th>
                <th className="pb-3 px-2 font-medium cursor-pointer hover:text-gray-700 min-w-[90px]">
                  <div className="flex items-center gap-1">Star Date <ArrowUpDown size={12} /></div>
                </th>
                <th className="pb-3 px-2 text-right font-medium min-w-[100px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCreators.map((creator) => (
                <tr
                  key={creator.id}
                  className={`hover:bg-orange-50/30 transition-colors group ${selectedCreators.includes(creator.id) ? 'bg-orange-50/50' : ''}`}
                >
                  <td className="py-3 px-2 text-center">
                    <input
                      type="checkbox"
                      className="rounded text-orange-500 focus:ring-orange-500 w-4 h-4 cursor-pointer"
                      checked={selectedCreators.includes(creator.id)}
                      onChange={(e) => handleSelectOne(e, creator.id)}
                    />
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <img src={creator.avatar} alt={creator.name} className="w-8 h-8 rounded-full border border-gray-200 bg-gray-50" />
                      <div>
                        <div className="font-medium text-gray-900 flex items-center gap-1 text-sm">
                          {creator.name}
                          <Star size={12} className="fill-orange-400 text-orange-400" />
                        </div>
                        <div className="text-xs text-gray-500">{creator.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-sm text-gray-500 max-w-[120px] truncate" title={creator.bio}>{creator.bio}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.category}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.country}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.contentType}</td>
                  <td className="py-3 px-2 text-sm font-semibold text-gray-800">{creator.followers}</td>
                  <td className="py-3 px-2 text-xs text-gray-500">{creator.followerGender}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.likes}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.videoEngagement}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.liveEngagement}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.avgViewVideo}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.avgViewLive}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.avgCommission}</td>
                  <td className="py-3 px-2 text-sm font-medium text-gray-800">{creator.gmv}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.itemsSold}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.gpm}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.gmvPerCustomer}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{creator.avgGmvRange}</td>
                  <td className="py-3 px-2">
                    <div className="flex flex-wrap gap-1">
                      {creator.tags.map(tag => (
                        <span key={tag} className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                          {tag}
                        </span>
                      ))}
                      <button className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium border border-dashed border-gray-300 text-gray-400 hover:text-orange-500 hover:border-orange-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Tag size={10} className="mr-0.5"/> Add
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-sm text-gray-500">{creator.starredDate}</td>
                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleFollowUp(creator.id)}
                        className="px-2 py-1 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded text-xs font-medium transition-colors"
                      >
                        Follow Up
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-700 rounded transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredCreators.length === 0 && (
            <div className="text-center py-20">
              <Search className="mx-auto h-12 w-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">No creators found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your filters or clear filters.</p>
            </div>
          )}
          </div>
        </div>
      </main>

      {/* Tag Modal */}
      {isTagModalOpen && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-[800px] overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Batch Tag</h2>
              <button onClick={() => setIsTagModalOpen(false)} className="text-gray-400 hover:text-gray-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Please enter tag name"
                    value={tagSearch}
                    onChange={(e) => setTagSearch(e.target.value)}
                    className="w-[200px] border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  />
                </div>
              </div>

              {/* Tag Groups */}
              <div className="space-y-4 max-h-[300px] overflow-y-auto">
                {filteredTagGroups.map((group) => (
                  <div key={group.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-medium text-gray-700">{group.name}</span>
                      <button className="text-orange-500 hover:text-orange-600">
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                            selectedTags.includes(tag)
                              ? 'bg-orange-500 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Tags */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600">Selected Tags</span>
                  <button
                    onClick={clearAllTags}
                    className="text-orange-500 hover:text-orange-600 text-sm font-medium"
                  >
                    Clear all
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 min-h-[32px]">
                  {selectedTags.length > 0 ? (
                    selectedTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium bg-orange-500 text-white"
                      >
                        {tag}
                        <button
                          onClick={() => toggleTag(tag)}
                          className="hover:text-orange-200"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400 text-sm">No tags selected</span>
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-orange-500 hover:bg-orange-50 rounded-lg transition-colors">
                <Plus size={16} />
                + New Tag Group
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsTagModalOpen(false);
                    setSelectedCreators([]);
                    setSelectedTags([]);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Skip
                </button>
                <button
                  onClick={() => {
                    alert(`Success!\nAdded tags to ${selectedCreators.length} creators: ${selectedTags.join(', ')}`);
                    setIsTagModalOpen(false);
                    setSelectedCreators([]);
                    setSelectedTags([]);
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-colors shadow-sm"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Sidebar Nav Item Component
function NavItem({ icon, label, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors text-sm font-medium ${
        active
          ? 'bg-orange-50 text-orange-600'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}
