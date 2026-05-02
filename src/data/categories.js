export const categories = [
  { id: 'startup-exit', label: '🚀 创业退出', color: '#f97316', desc: '创建公司/产品后成功卖出或上市套现' },
  { id: 'indie-hacker', label: '💻 独立开发', color: '#8b5cf6', desc: '开发并运营自己的互联网产品，靠被动收入退休' },
  { id: 'investment', label: '📈 投资理财', color: '#10b981', desc: '高储蓄率 + 指数基金/房产等投资，按 FIRE 4% 法则退休' },
  { id: 'real-estate', label: '🏠 房产收租', color: '#ec4899', desc: '购置多处房产，依靠租金被动收入退休' },
  { id: 'freelancer', label: '✍️ 自由职业', color: '#06b6d4', desc: '作为自由职业者工作，实现时间自由和收入自由' },
  { id: 'content-creator', label: '📱 内容创作', color: '#f43f5e', desc: '通过自媒体获得广告和赞助收入' },
  { id: 'geo-arbitrage', label: '🌍 地理套利', color: '#14b8a6', desc: '在高收入地区赚钱，到低消费地区生活' },
  { id: 'lean-fire', label: '💰 极简 FIRE', color: '#eab308', desc: '通过极度节俭和极简生活，以较低资产门槛退休' },
];

export const freelancerTypes = [
  { id: 'designer', label: '🎨 设计师', desc: 'UI/UX 设计、品牌设计、插画' },
  { id: 'developer', label: '💻 开发者', desc: 'Web 开发、App 开发、自动化脚本' },
  { id: 'writer', label: '✏️ 写作者', desc: '文案、技术写作、翻译' },
  { id: 'photographer', label: '📸 摄影/视频', desc: '商业摄影、视频制作' },
  { id: 'consultant', label: '📊 咨询顾问', desc: '管理咨询、财务顾问' },
  { id: 'educator', label: '🎓 在线教育', desc: '在线课程、辅导' },
  { id: 'creative', label: '🎵 创意艺术', desc: '音乐、手工艺、数字艺术' },
];

export function getCategoryById(id) {
  return categories.find(c => c.id === id);
}

export function getFreelancerTypeById(id) {
  return freelancerTypes.find(f => f.id === id);
}
