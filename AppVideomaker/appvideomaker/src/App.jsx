import React, { useState, useMemo, useEffect } from 'react';
import { 
  Camera, Video, Scissors, Aperture, Star, MapPin, Search, User, Home, Heart, ChevronLeft, 
  Clock, CheckCircle, Instagram, Filter, Zap, BarChart3, Eye, MessageCircle, X, Edit3, 
  LogOut, Wallet, Bell, Send, Package, CreditCard, Shield, ArrowRight, Mail, Phone, Lock, 
  Image as ImageIcon, FileText, CheckCircle2, Play, Settings, Upload
} from 'lucide-react';

// ===============================
// UTILITÁRIOS & STORAGE
// ===============================

const STORAGE_KEYS = {
  AUTH: 'videomap_auth',
  PROFESSIONALS: 'videomap_professionals',
  ORDERS: 'videomap_orders',
  FAVORITES: 'videomap_favorites'
};

const loadFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch { return defaultValue; }
};

const saveToStorage = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {
    // Silently fail if localStorage is not available
  }
};

// ===============================
// DADOS INICIAIS
// ===============================

const CATEGORIES = [
  { id: 'all', name: 'Todos', icon: <Aperture size={20} /> },
  { id: 'comercial', name: 'Comercial', icon: <Instagram size={20} /> },
  { id: 'casamento', name: 'Casamento', icon: <Heart size={20} /> },
  { id: 'drone', name: 'Drone', icon: <Aperture size={20} /> },
  { id: 'edicao', name: 'Edição', icon: <Scissors size={20} /> },
  { id: 'fotos', name: 'Fotografia', icon: <Camera size={20} /> },
];

const VIDEO_TYPES = [
  { id: 'casamento', name: 'Casamentos' },
  { id: 'eventos', name: 'Eventos' },
  { id: 'reels', name: 'Reels' },
  { id: 'comercial', name: 'Comercial' },
  { id: 'corporativo', name: 'Corporativo' },
  { id: 'drone', name: 'Drone' },
  { id: 'documentario', name: 'Documentário' },
  { id: 'edicao', name: 'Edição' },
  { id: 'fotografia', name: 'Fotografia' },
];

const LOCATIONS = [
  { state: 'SP', cities: ['São Paulo', 'Campinas', 'Santos', 'Sorocaba'] },
  { state: 'RJ', cities: ['Rio de Janeiro', 'Niterói', 'Cabo Frio'] },
  { state: 'MG', cities: ['Belo Horizonte', 'Uberlândia'] },
];

const INITIAL_PROFESSIONALS = [];

// Exemplo de estrutura para novos profissionais cadastrados:
// {
//   id: timestamp,
//   name: string,
//   category: string,
//   rating: number,
//   reviews: number,
//   minPrice: number,
//   city: string,
//   state: string,
//   phone: string,
//   tags: string[],
//   image: base64string (FileReader),
//   bio: string,
//   projectsCount: number,
//   experienceYears: number,
//   works: [{ id, title, description, category, imageUrl, videoUrl, createdAt }],
//   plan: 'basic' | 'pro' | 'turbo'
// }

const PLANS = [
  {
    id: 'basic', name: 'Básico', price: 0, color: 'gray',
    features: ['Perfil na plataforma', 'Até 3 fotos portfolio', 'Receber até 5 pedidos/mês']
  },
  {
    id: 'pro', name: 'Pro', price: 49, color: 'blue',
    features: ['Tudo do Básico', 'Badge verificado', 'Portfolio ilimitado', '20 pedidos/mês', 'Destaque na busca']
  },
  {
    id: 'turbo', name: 'Turbo', price: 149, color: 'purple',
    features: ['Tudo do Pro', 'Selo DESTAQUE', 'Pedidos ilimitados', 'Posição premium', 'Analytics avançado']
  },
];

// ===============================
// TELA DE SPLASH/ONBOARDING
// ===============================

const OnboardingScreen = ({ onSelectMode }) => {
  const [step, setStep] = useState(0);

  const features = [
    { icon: <Search size={32} />, title: 'Encontre profissionais', desc: 'Videomakers, fotógrafos e editores verificados.' },
    { icon: <Shield size={32} />, title: 'Contrate com segurança', desc: 'Veja portfólio, avaliações e preços antes de decidir.' },
    { icon: <Zap size={32} />, title: 'Receba rápido', desc: 'Profissionais disponíveis hoje para trabalhos urgentes.' },
  ];

  if (step < features.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 flex flex-col items-center justify-between p-6 text-white">
        <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-xl">
            {features[step].icon}
          </div>
          <h2 className="text-3xl font-black mb-3">{features[step].title}</h2>
          <p className="text-purple-100 text-lg">{features[step].desc}</p>
        </div>
        <div className="w-full max-w-md">
          <div className="flex gap-2 justify-center mb-6">
            {features.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all ${i === step ? 'w-8 bg-white' : 'w-2 bg-white/30'}`}></div>
            ))}
          </div>
          <button onClick={() => setStep(step + 1)} className="w-full bg-white text-blue-900 font-bold py-4 rounded-xl">
            {step === features.length - 1 ? 'Começar' : 'Próximo'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-purple-600 rounded-full opacity-20 blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-[100px] translate-x-1/3 translate-y-1/3"></div>
      <div className="z-10 text-center w-full max-w-md">
        <h1 className="text-5xl font-black text-white tracking-tighter mb-2">VideoMap</h1>
        <p className="text-gray-400 mb-12">O marketplace de serviços audiovisuais</p>
        <div className="space-y-4">
          <button onClick={() => onSelectMode('client')} className="w-full bg-white group hover:bg-gray-50 transition-all p-1 rounded-2xl">
            <div className="bg-white border-2 border-transparent group-hover:border-orange-100 rounded-xl p-5 flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0">
                <Search size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Quero Contratar</h3>
                <p className="text-gray-500 text-sm">Buscar videomakers e fotógrafos</p>
              </div>
            </div>
          </button>
          <button onClick={() => onSelectMode('pro')} className="w-full bg-gray-800 hover:bg-gray-700 transition-all p-1 rounded-2xl border border-gray-700">
            <div className="rounded-xl p-5 flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-orange-400 shrink-0">
                <Video size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Sou Videomaker</h3>
                <p className="text-gray-400 text-sm">Gerenciar perfil e conseguir jobs</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

// ===============================
// SELEÇÃO DE CIDADE (Cliente sem login)
// ===============================

const CitySelectorScreen = ({ onSelectCity }) => {
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const handleConfirm = () => {
    if (!selectedCity) {
      alert('⚠️ Por favor, selecione uma cidade');
      return;
    }
    saveToStorage('videomap_client_city', { state: selectedState, city: selectedCity });
    onSelectCity({ state: selectedState, city: selectedCity });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6">
      <button onClick={() => window.location.reload()} className="self-start mb-8 text-gray-600">
        <ChevronLeft size={24} />
      </button>
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <h1 className="text-3xl font-black text-gray-900 mb-2">
          Qual sua cidade?
        </h1>
        <p className="text-gray-500 mb-8">
          Vamos encontrar os melhores videomakers perto de você
        </p>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Estado</label>
            <select 
              value={selectedState} 
              onChange={(e) => { setSelectedState(e.target.value); setSelectedCity(''); }}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
            >
              <option value="">Selecione um estado</option>
              {LOCATIONS.map(l => <option key={l.state} value={l.state}>{l.state}</option>)}
            </select>
          </div>

          {selectedState && (
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Cidade</label>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
              >
                <option value="">Selecione uma cidade</option>
                {LOCATIONS.find(l => l.state === selectedState)?.cities.map(c => 
                  <option key={c} value={c}>{c}</option>
                )}
              </select>
            </div>
          )}

          <button 
            onClick={handleConfirm} 
            disabled={!selectedCity}
            className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl mt-6 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

// ===============================
// AUTH/LOGIN (SÓ PARA PROFISSIONAIS)
// ===============================

const AuthScreen = ({ mode, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '', 
    name: '', 
    phone: '',
    bio: '',
    city: '',
    state: '',
    category: '',
    tags: [],
    minPrice: '',
    image: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;
    
    if (!isLogin) {
      // Criar novo profissional
      const newProfessional = {
        id: Date.now(),
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
        phone: formData.phone || '',
        bio: formData.bio || '',
        description: formData.bio || '',
        city: formData.city,
        state: formData.state,
        category: formData.category || 'comercial',
        tags: formData.tags,
        minPrice: Number(formData.minPrice) || 500,
        image: formData.image,
        rating: 5.0,
        reviews: 0,
        projectsCount: 0,
        experienceYears: 0,
        plan: 'basic',
        works: [],
        services: [],
        isFeatured: false,
        isVerified: false,
        availableNow: true,
        createdAt: new Date().toISOString()
      };

      // Salvar no localStorage
      const existingPros = loadFromStorage(STORAGE_KEYS.PROFESSIONALS, []);
      saveToStorage(STORAGE_KEYS.PROFESSIONALS, [...existingPros, newProfessional]);
    }
    
    const userData = {
      id: Date.now(),
      email: formData.email,
      name: formData.name || formData.email.split('@')[0],
      phone: formData.phone || '',
      role: mode,
      createdAt: new Date().toISOString()
    };
    
    saveToStorage(STORAGE_KEYS.AUTH, userData);
    onLogin(userData);
  };

  if (!isLogin) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col p-6 overflow-y-auto pb-20">
        <button onClick={() => setIsLogin(true)} className="self-start mb-4 text-gray-600">
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1 max-w-md mx-auto w-full">
          <h1 className="text-3xl font-black text-gray-900 mb-2">Criar Perfil Profissional</h1>
          <p className="text-gray-500 mb-6">Preencha suas informações</p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Foto de Perfil */}
            <div className="flex flex-col items-center mb-4">
              <label className="cursor-pointer">
                {formData.image ? (
                  <img src={formData.image} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-orange-200" />
                ) : (
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <Camera size={32} className="text-gray-400" />
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              <p className="text-xs text-gray-500 mt-2">Toque para adicionar foto</p>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Nome Completo *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                placeholder="Seu nome ou nome do estúdio"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">E-mail *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Senha *</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">WhatsApp</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                placeholder="(11) 99999-9999"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Estado *</label>
                <select 
                  value={formData.state} 
                  onChange={(e) => setFormData({ ...formData, state: e.target.value, city: '' })}
                  className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                  required
                >
                  <option value="">UF</option>
                  {LOCATIONS.map(l => <option key={l.state} value={l.state}>{l.state}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Cidade *</label>
                <select 
                  value={formData.city} 
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                  disabled={!formData.state}
                  required
                >
                  <option value="">Cidade</option>
                  {LOCATIONS.find(l => l.state === formData.state)?.cities.map(c => 
                    <option key={c} value={c}>{c}</option>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Categoria Principal *</label>
              <select 
                value={formData.category} 
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                required
              >
                <option value="">Selecione</option>
                {CATEGORIES.filter(c => c.id !== 'all').map(c => 
                  <option key={c.id} value={c.id}>{c.name}</option>
                )}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Preço Mínimo (R$)</label>
              <input
                type="number"
                value={formData.minPrice}
                onChange={(e) => setFormData({ ...formData, minPrice: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                placeholder="500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500 h-24 resize-none"
                placeholder="Conte sobre você e seu trabalho..."
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Tags/Especialidades</label>
              <input
                type="text"
                value={formData.tags.join(', ')}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                placeholder="Ex: Casamentos, Reels, 4K (separados por vírgula)"
              />
            </div>

            <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl mt-6">
              Criar Conta
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Tela de login simples
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6">
      <button onClick={() => window.location.reload()} className="self-start mb-8 text-gray-600">
        <ChevronLeft size={24} />
      </button>
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Bem-vindo de Volta</h1>
        <p className="text-gray-500 mb-8">Entre com seu e-mail e senha</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">E-mail</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
              placeholder="seu@email.com"
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Senha</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl mt-6">
            Entrar
          </button>
        </form>
        <button onClick={() => setIsLogin(false)} className="text-center text-sm text-gray-600 mt-6">
          Não tem conta? <span className="text-orange-600 font-bold">Cadastre-se</span>
        </button>
      </div>
    </div>
  );
};

// ===============================
// COMPONENTES DO CLIENTE
// ===============================

const FilterBar = ({ filters, setFilters, isOpen, setIsOpen }) => {
  if (!isOpen) return null;
  return (
    <div className="bg-white border-b border-gray-100 p-4 animate-in slide-in-from-top-5 absolute w-full z-40 shadow-lg top-[130px] max-h-[70vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-800 flex items-center gap-2"><Filter size={18} /> Filtros</h3>
        <button onClick={() => setIsOpen(false)} className="text-gray-500 text-sm">Fechar</button>
      </div>
      
      {/* Tipo de Vídeo */}
      <div className="mb-4">
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Tipo de Vídeo</label>
        <div className="flex flex-wrap gap-2">
          {VIDEO_TYPES.map(type => (
            <button
              key={type.id}
              onClick={() => setFilters({ ...filters, videoType: filters.videoType === type.id ? '' : type.id })}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                filters.videoType === type.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.name}
            </button>
          ))}
        </div>
      </div>

      {/* Faixa de Preço */}
      <div className="mb-4">
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Faixa de Preço (R$)</label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Mín"
            value={filters.minPrice || ''}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            className="w-1/2 bg-gray-50 border border-gray-200 rounded-lg py-2 px-3 text-sm outline-none focus:border-orange-500"
          />
          <span className="text-gray-400 text-sm">até</span>
          <input
            type="number"
            placeholder="Máx"
            value={filters.maxPrice || ''}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            className="w-1/2 bg-gray-50 border border-gray-200 rounded-lg py-2 px-3 text-sm outline-none focus:border-orange-500"
          />
        </div>
      </div>

      {/* Avaliação */}
      <div className="mb-4">
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Avaliação Mínima</label>
        <div className="flex gap-2">
          {[3, 3.5, 4, 4.5, 5].map(rating => (
            <button
              key={rating}
              onClick={() => setFilters({ ...filters, minRating: filters.minRating === rating ? 0 : rating })}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                filters.minRating === rating
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ★ {rating}+
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="flex items-center gap-2 bg-red-50 p-3 rounded-lg border border-red-100 cursor-pointer">
          <input type="checkbox" className="accent-red-500 w-4 h-4" checked={filters.availableNow} onChange={(e) => setFilters({ ...filters, availableNow: e.target.checked })} />
          <div className="flex flex-col"><span className="text-sm font-bold text-red-600 flex items-center gap-1"><Clock size={14} /> Disponível Hoje</span></div>
        </label>
      </div>
      <div className="mb-4">
        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Localização</label>
        <div className="flex gap-2">
          <select className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm flex-1" value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value, city: '' })}>
            <option value="">Estado</option>{LOCATIONS.map(l => <option key={l.state} value={l.state}>{l.state}</option>)}
          </select>
          <select className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm flex-[2]" value={filters.city} onChange={(e) => setFilters({ ...filters, city: e.target.value })} disabled={!filters.state}>
            <option value="">Cidade</option>{LOCATIONS.find(l => l.state === filters.state)?.cities.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <button onClick={() => setIsOpen(false)} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg">Aplicar</button>
    </div>
  );
};

const Header = ({ onToggleFilter, activeFilters, onLogout, searchQuery, setSearchQuery, notifications }) => {
  const hasActiveFilters = activeFilters.state || activeFilters.availableNow;
  return (
    <header className="sticky top-0 z-30 bg-slate-800 border-b border-slate-700 pb-2">
      <div className="px-4 pt-4 flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="text-xl font-black text-orange-500 tracking-tight">VideoMap</h1>
          <span className="text-xs text-gray-400">Contratante</span>
        </div>
        <div className="flex gap-2">
          <button onClick={onToggleFilter} className={`p-2 rounded-full relative ${hasActiveFilters ? 'bg-orange-600 text-white' : 'bg-slate-700 text-gray-300'}`}>
            <Filter size={20} />
            {hasActiveFilters && <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-800"></span>}
          </button>
          <button className="p-2 bg-slate-700 rounded-full text-gray-300 hover:bg-slate-600 relative">
            <Bell size={20} />
            {notifications > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{notifications}</span>}
          </button>
          <button onClick={onLogout} className="p-2 bg-slate-700 rounded-full text-gray-300 hover:bg-slate-600">
            <LogOut size={20} />
          </button>
        </div>
      </div>
      <div className="px-4 mt-3">
        <div className="bg-slate-700 rounded-lg flex items-center px-3 py-2.5 border border-transparent focus-within:border-orange-500 transition-all">
          <Search className="text-gray-400 mr-2" size={18} />
          <input
            type="text"
            placeholder="Buscar profissional..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent w-full text-sm outline-none placeholder-gray-400 text-white"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-gray-400 ml-2"><X size={16} /></button>
          )}
        </div>
      </div>
    </header>
  );
};

const ProfessionalCard = ({ pro, onClick, isFavorite, onToggleFavorite }) => (
  <div onClick={() => onClick(pro)} className={`bg-slate-800 rounded-xl shadow-lg border overflow-hidden mb-4 cursor-pointer active:scale-[0.98] transition-all relative ${pro.isFeatured ? 'border-orange-500 ring-2 ring-orange-500/50' : 'border-slate-700'}`}>
    {pro.isFeatured && <div className="absolute top-0 left-0 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-br-lg z-10 flex items-center gap-1 shadow-md"><Zap size={10} className="fill-white" /> DESTAQUE</div>}
    <button onClick={(e) => { e.stopPropagation(); onToggleFavorite(pro.id); }} className="absolute top-2 right-2 z-20 bg-black/40 hover:bg-black/60 backdrop-blur-sm p-2 rounded-full transition-colors">
      <Heart size={16} className={isFavorite ? "fill-red-500 text-red-500" : "text-white"} />
    </button>
    <div className="relative h-44">
      <img src={pro.image} alt={pro.name} className="w-full h-full object-cover" />
      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-10 flex justify-between items-end">
        <div className="text-white w-full">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1 mb-1">
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-bold">{pro.rating}</span>
              <span className="text-[10px] opacity-80">({pro.reviews})</span>
            </div>
            {pro.availableNow && <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold flex items-center gap-1 animate-pulse"><Clock size={8} /> HOJE</span>}
          </div>
          <h3 className="font-bold text-lg leading-none mb-1 flex items-center gap-1">
            {pro.name}
            {pro.isVerified && <CheckCircle size={14} className="text-blue-400 fill-blue-400/20" />}
          </h3>
          <div className="flex items-center gap-1 text-[10px] opacity-90"><MapPin size={10} /> {pro.city} - {pro.state}</div>
        </div>
      </div>
    </div>
    <div className="p-3">
      <div className="flex flex-wrap gap-1 mb-3">
        {pro.tags.map((tag, i) => <span key={i} className="text-[10px] bg-slate-700 text-gray-300 px-2 py-0.5 rounded-md font-medium">{tag}</span>)}
      </div>
      <div className="flex items-center justify-between border-t border-slate-700 pt-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase font-bold">A partir de</span>
          <span className="text-lg font-bold text-orange-500">R$ {pro.minPrice}</span>
        </div>
        <button className="bg-orange-600 text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-orange-700">Ver Perfil</button>
      </div>
    </div>
  </div>
);

const PortfolioGallery = ({ images, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  return (
    <div className="fixed inset-0 z-[70] bg-black flex flex-col">
      <div className="flex justify-between items-center p-4">
        <span className="text-white text-sm">{currentIndex + 1} / {images.length}</span>
        <button onClick={onClose} className="text-white p-2"><X size={24} /></button>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <img src={images[currentIndex]} alt="" className="max-w-full max-h-full object-contain" />
      </div>
      <div className="flex gap-2 p-4 overflow-x-auto">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setCurrentIndex(i)}
            className={`w-16 h-16 object-cover rounded-lg cursor-pointer ${i === currentIndex ? 'ring-2 ring-white' : 'opacity-50'}`}
          />
        ))}
      </div>
    </div>
  );
};

const ModalDetail = ({ pro, onClose, isFavorite, onToggleFavorite, onRequestQuote }) => {
  const [activeTab, setActiveTab] = useState('grid');
  const [showGallery, setShowGallery] = useState(false);
  
  if (!pro) return null;
  
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Olá! Vi seu perfil no VideoMap e gostaria de um orçamento.`);
    window.open(`https://wa.me/55${pro.phone}?text=${message}`, '_blank');
  };

  const works = pro.works || [];
  const stats = {
    posts: works.length,
    projects: pro.projectsCount || 0,
    experience: pro.experienceYears || 0,
    rating: pro.rating || 0
  };

  return (
    <>
      <div className="fixed inset-0 z-[60] flex flex-col bg-slate-900 animate-in slide-in-from-bottom-10 duration-300 overflow-y-auto">
        {/* Header com botões */}
        <div className="sticky top-0 z-50 bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between">
          <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full text-white">
            <ChevronLeft size={24} />
          </button>
          <h3 className="font-bold text-lg text-white">{pro.name}</h3>
          <button onClick={() => onToggleFavorite(pro.id)} className="p-2 hover:bg-slate-700 rounded-full">
            <Heart size={24} className={isFavorite ? "fill-red-500 text-red-500" : "text-white"} />
          </button>
        </div>

        {/* Perfil Estilo Instagram */}
        <div className="px-4 pt-4 pb-24">
          {/* Avatar e Stats */}
          <div className="flex items-center gap-4 mb-4">
            {pro.image ? (
              <img src={pro.image} alt={pro.name} className="w-20 h-20 rounded-full object-cover border-4 border-slate-700 shadow-lg" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg border-4 border-slate-700">
                {pro.name[0].toUpperCase()}
              </div>
            )}
            
            <div className="flex-1 flex justify-around text-center">
              <div>
                <div className="font-bold text-xl text-white">{stats.posts}</div>
                <div className="text-xs text-gray-400">posts</div>
              </div>
              <div>
                <div className="font-bold text-xl text-white">{stats.projects}</div>
                <div className="text-xs text-gray-400">projetos</div>
              </div>
              <div>
                <div className="font-bold text-xl text-white">{stats.experience}a</div>
                <div className="text-xs text-gray-400">experiência</div>
              </div>
              <div>
                <div className="font-bold text-xl text-white">{stats.rating}</div>
                <div className="text-xs text-gray-400">avaliação</div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-4">
            <h3 className="font-bold text-sm mb-1 flex items-center gap-1 text-white">
              {pro.name}
              {pro.isVerified && <CheckCircle size={16} className="text-blue-400" />}
            </h3>
            <p className="text-sm text-gray-300 mb-2">{pro.bio || pro.description}</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {pro.tags?.map((tag, i) => (
                <span key={i} className="text-xs text-orange-400 font-medium">#{tag}</span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
              <MapPin size={14} /> {pro.city}, {pro.state}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span className="font-bold">{pro.rating}</span>
              <span className="text-gray-400">({pro.reviews} avaliações)</span>
            </div>
          </div>

          {/* Highlights/Stories */}
          <div className="flex gap-4 mb-4 overflow-x-auto pb-2">
            {pro.services?.slice(0, 4).map((service, i) => (
              <button 
                key={i} 
                onClick={() => alert(`📦 Serviço: ${service.title}\n💰 Preço: R$ ${service.price}\n\n${service.desc}`)}
                className="flex flex-col items-center min-w-[70px]"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-1 border-2 border-orange-400">
                  <span className="text-xl">💼</span>
                </div>
                <span className="text-[10px] text-gray-300 text-center leading-tight">{service.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-700 mb-4">
            <button
              onClick={() => setActiveTab('grid')}
              className={`flex-1 py-3 text-center ${activeTab === 'grid' ? 'border-b-2 border-white' : ''}`}
            >
              <div className="inline-flex items-center justify-center w-6 h-6">
                <div className="grid grid-cols-3 gap-[2px]">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className={`w-[3px] h-[3px] ${activeTab === 'grid' ? 'bg-white' : 'bg-gray-500'}`}></div>
                  ))}
                </div>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('reels')}
              className={`flex-1 py-3 text-center ${activeTab === 'reels' ? 'border-b-2 border-white' : ''}`}
            >
              <Play size={24} className={`mx-auto ${activeTab === 'reels' ? 'text-white' : 'text-gray-500'}`} />
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`flex-1 py-3 text-center ${activeTab === 'services' ? 'border-b-2 border-white' : ''}`}
            >
              <Package size={24} className={`mx-auto ${activeTab === 'services' ? 'text-white' : 'text-gray-500'}`} />
            </button>
          </div>

          {/* Grid de Posts - Layout Horizontal */}
          {activeTab === 'grid' && (
            <div className="space-y-4">
              {works.length > 0 ? (
                works.map((work) => (
                  <div key={work.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-lg" onClick={() => setShowGallery(true)}>
                    <div className="relative">
                      <img src={work.imageUrl} alt={work.title} className="w-full h-56 object-cover" />
                      {work.videoUrl && (
                        <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center shadow-xl">
                          <Play size={24} className="text-white fill-white ml-1" />
                        </button>
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-white text-lg mb-1">{work.title}</h4>
                      <p className="text-gray-400 text-sm mb-3">{work.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Eye size={16} /> {work.views || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart size={16} /> {work.likes || 0}
                        </span>
                        <span className="px-2 py-1 bg-slate-700 rounded-full text-xs text-orange-400">
                          #{work.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 text-gray-400">
                  <Camera size={48} className="mx-auto mb-3 opacity-20" />
                  <p className="mb-2">Nenhum trabalho publicado</p>
                </div>
              )}
            </div>
          )}

          {/* Reels */}
          {activeTab === 'reels' && (
            <div className="grid grid-cols-3 gap-[2px]">
              {works.filter(w => w.videoUrl).length > 0 ? (
                works.filter(w => w.videoUrl).map((work) => (
                  <div key={work.id} className="aspect-[9/16] bg-slate-800 relative cursor-pointer">
                    <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 text-white text-xs flex items-center gap-1">
                      <Play size={14} className="fill-white" /> {work.views}
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-3 text-center py-20 text-gray-400">
                  <Play size={48} className="mx-auto mb-3 opacity-20" />
                  <p>Nenhum vídeo publicado</p>
                </div>
              )}
            </div>
          )}

          {/* Serviços/Pacotes */}
          {activeTab === 'services' && (
            <div className="space-y-3">
              <h3 className="font-bold text-lg text-white mb-3">Pacotes e Serviços</h3>
              {pro.services?.map((service) => (
                <div key={service.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white">{service.title}</h4>
                    <p className="font-bold text-orange-400 text-lg">R$ {service.price}</p>
                  </div>
                  <p className="text-sm text-gray-400">{service.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Botões de Ação Fixos */}
        <div className="fixed bottom-0 w-full bg-slate-800 border-t border-slate-700 p-4 pb-safe flex flex-col gap-2 z-50 shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">A partir de</span>
              <span className="font-bold text-white text-xl">R$ {pro.minPrice}</span>
            </div>
            <button onClick={() => onRequestQuote(pro)} className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg">
              <Send size={18} /> Pedir Orçamento
            </button>
          </div>
          <button onClick={handleWhatsAppClick} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg">
            <MessageCircle size={18} /> WhatsApp Direto
          </button>
        </div>
      </div>
      {showGallery && <PortfolioGallery images={works.map(w => w.imageUrl)} onClose={() => setShowGallery(false)} />}
    </>
  );
};

const OrdersTab = ({ orders, professionals }) => {
  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      accepted: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700'
    };
    const labels = {
      pending: 'Aguardando',
      accepted: 'Aceito',
      completed: 'Concluído',
      cancelled: 'Cancelado'
    };
    return <span className={`text-xs font-bold px-2 py-1 rounded ${styles[status]}`}>{labels[status]}</span>;
  };

  return (
    <div className="px-4 pt-4 pb-24">
      <h2 className="font-bold text-xl mb-4 text-white">Meus Pedidos</h2>
      {orders.length > 0 ? (
        <div className="space-y-3">
          {orders.map(order => {
            const pro = professionals.find(p => p.id === order.professionalId);
            return (
              <div key={order.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <img src={pro?.image} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-bold text-white">{pro?.name}</h4>
                      <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {getStatusBadge(order.status)}
                </div>
                <p className="text-sm text-gray-300 mb-2">{order.message}</p>
                {order.response && (
                  <div className="bg-orange-900/30 p-3 rounded-lg mt-2 border border-orange-800/50">
                    <p className="text-xs font-bold text-orange-400 mb-1">Resposta do profissional:</p>
                    <p className="text-sm text-gray-300">{order.response}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <Package size={48} className="mx-auto mb-2 opacity-20" />
          <p>Nenhum pedido ainda</p>
        </div>
      )}
    </div>
  );
};

const AccountTab = ({ user, onLogout, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    image: user.image || ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdateUser(editForm);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="px-4 pt-4 pb-24">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => setIsEditing(false)} className="text-gray-300">
            <ChevronLeft size={24} />
          </button>
          <h2 className="font-bold text-xl text-white">Editar Perfil</h2>
          <button onClick={handleSave} className="text-orange-500 font-bold">Salvar</button>
        </div>

        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-2">
            {editForm.image ? (
              <img src={editForm.image} alt="Profile" className="w-24 h-24 rounded-full object-cover shadow-lg border-4 border-slate-700" />
            ) : (
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg border-4 border-slate-700">
                {editForm.name[0]?.toUpperCase() || 'U'}
              </div>
            )}
            <label className="absolute bottom-0 right-0 bg-orange-600 text-white p-2 rounded-full cursor-pointer hover:bg-orange-700 shadow-lg">
              <Camera size={16} />
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          <p className="text-xs text-gray-400">Toque para alterar a foto</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold text-gray-300 mb-2 block">Nome</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 outline-none focus:border-orange-500 text-white"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-300 mb-2 block">Email</label>
            <input
              type="email"
              value={editForm.email}
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 outline-none focus:border-orange-500 text-white"
              placeholder="seu@email.com"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4 pb-24">
      <h2 className="font-bold text-xl mb-6 text-white">Minha Conta</h2>
      <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-5 mb-4">
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-700">
          {user.image ? (
            <img src={user.image} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
          ) : (
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              {user.name[0].toUpperCase()}
            </div>
          )}
          <div>
            <h3 className="font-bold text-white">{user.name}</h3>
            <p className="text-sm text-gray-400">{user.email}</p>
          </div>
        </div>
        <div className="space-y-3">
          <button 
            onClick={() => setIsEditing(true)}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <span className="flex items-center gap-3 text-gray-700"><User size={20} /> Editar Perfil</span>
            <ArrowRight size={18} className="text-gray-400" />
          </button>
          <button 
            onClick={() => alert('🔔 Suas notificações aparecerão aqui em breve!')}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <span className="flex items-center gap-3 text-gray-700"><Bell size={20} /> Notificações</span>
            <ArrowRight size={18} className="text-gray-400" />
          </button>
          <button 
            onClick={() => alert('🔒 Configurações de privacidade: você pode controlar quem vê seu perfil e seus pedidos.')}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <span className="flex items-center gap-3 text-gray-700"><Shield size={20} /> Privacidade</span>
            <ArrowRight size={18} className="text-gray-400" />
          </button>
        </div>
      </div>
      <button onClick={onLogout} className="w-full bg-red-50 text-red-600 font-bold py-4 rounded-xl flex items-center justify-center gap-2">
        <LogOut size={20} /> Sair da Conta
      </button>
    </div>
  );
};

const QuoteRequestModal = ({ pro, onClose, onSubmit }) => {
  const [message, setMessage] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSubmit({ professionalId: pro.id, message });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-end animate-in fade-in duration-200">
      <div className="bg-white w-full rounded-t-3xl p-6 animate-in slide-in-from-bottom-10 duration-300">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-xl text-gray-900">Solicitar Orçamento</h3>
          <button onClick={onClose} className="text-gray-400"><X size={24} /></button>
        </div>
        <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
          <img src={pro.image} className="w-12 h-12 rounded-lg object-cover" />
          <div>
            <h4 className="font-bold text-gray-800">{pro.name}</h4>
            <p className="text-xs text-gray-500">{pro.city} - {pro.state}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Descreva seu projeto</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ex: Preciso de 5 reels para divulgar meu produto no Instagram. Tenho as filmagens prontas, só preciso de edição..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-700 outline-none focus:border-orange-500 h-32 resize-none mb-4"
            required
          />
          <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
            <Send size={18} /> Enviar Pedido
          </button>
        </form>
      </div>
    </div>
  );
};

// ===============================
// COMPONENTES DO PROFISSIONAL
// ===============================

const ProHeader = ({ onLogout, user, notifications }) => (
  <header className="bg-gray-900 text-white pt-6 pb-6 px-4 rounded-b-3xl shadow-xl">
    <div className="flex justify-between items-start mb-6">
      <h1 className="text-xl font-bold flex items-center gap-2">
        <Video className="text-purple-400" />
        Painel Pro
      </h1>
      <div className="flex gap-2">
        <button className="relative text-xs bg-gray-800 p-2 rounded-full border border-gray-700">
          <Bell size={18} />
          {notifications > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{notifications}</span>}
        </button>
        <button onClick={onLogout} className="text-xs bg-gray-800 px-3 py-1 rounded-full border border-gray-700">Sair</button>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center font-bold text-2xl shadow-lg border-2 border-gray-800">
        {user.name[0].toUpperCase()}
      </div>
      <div>
        <h2 className="font-bold text-lg">{user.name}</h2>
        <div className="flex gap-2 text-xs">
          <span className="bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">Plano Básico</span>
        </div>
      </div>
    </div>
  </header>
);

const ProDashboard = ({ stats, onNavigateToPlans }) => (
  <div className="px-4 -mt-4 pb-20">
    <div className="grid grid-cols-2 gap-4 mb-6">
      <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex flex-col justify-between h-28">
        <div className="flex justify-between items-start">
          <div className="p-2 bg-blue-900/50 rounded-lg text-blue-400"><Eye size={18} /></div>
          <span className="text-xs font-bold text-green-400 bg-green-900/30 px-1.5 py-0.5 rounded">+12%</span>
        </div>
        <div>
          <span className="text-2xl font-black text-white">{stats.views}</span>
          <p className="text-xs text-gray-400">Visualizações no perfil</p>
        </div>
      </div>
      <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex flex-col justify-between h-28">
        <div className="flex justify-between items-start">
          <div className="p-2 bg-green-900/50 rounded-lg text-green-400"><Package size={18} /></div>
          <span className="text-xs font-bold text-green-400 bg-green-900/30 px-1.5 py-0.5 rounded">+5</span>
        </div>
        <div>
          <span className="text-2xl font-black text-white">{stats.requests}</span>
          <p className="text-xs text-gray-400">Pedidos recebidos</p>
        </div>
      </div>
    </div>

    <div className="bg-gradient-to-r from-blue-900 to-slate-800 rounded-2xl p-5 text-white shadow-lg mb-6 relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="font-bold text-lg mb-1">Upgrade para Pro</h3>
        <p className="text-blue-200 text-xs mb-3 w-2/3">Receba 3x mais pedidos com destaque na busca</p>
        <button 
          onClick={onNavigateToPlans}
          className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2 px-4 rounded-lg"
        >
          Ver Planos
        </button>
      </div>
      <Zap className="absolute right-[-10px] bottom-[-10px] w-24 h-24 text-blue-500 opacity-20 rotate-12" />
    </div>
  </div>
);

const ProOrders = ({ orders, onRespond }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [response, setResponse] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!response.trim()) return;
    onRespond(selectedOrder.id, response);
    setSelectedOrder(null);
    setResponse('');
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      accepted: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700'
    };
    const labels = {
      pending: 'Aguardando',
      accepted: 'Aceito',
      completed: 'Concluído',
      cancelled: 'Cancelado'
    };
    return <span className={`text-xs font-bold px-2 py-1 rounded ${styles[status]}`}>{labels[status]}</span>;
  };

  return (
    <div className="px-4 pt-4 pb-24 bg-slate-900 min-h-screen">
      <h2 className="font-bold text-xl mb-4 text-white">Pedidos Recebidos</h2>
      {orders.length > 0 ? (
        <div className="space-y-3">
          {orders.map(order => (
            <div key={order.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-white">Cliente: {order.clientName}</h4>
                  <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                {getStatusBadge(order.status)}
              </div>
              <p className="text-sm text-gray-300 mb-3 bg-slate-700 p-3 rounded-lg">{order.message}</p>
              {order.status === 'pending' && (
                <button onClick={() => setSelectedOrder(order)} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded-lg text-sm">
                  Responder
                </button>
              )}
              {order.response && (
                <div className="bg-green-900/30 p-3 rounded-lg mt-2 border border-green-700">
                  <p className="text-xs font-bold text-green-400 mb-1">Sua resposta:</p>
                  <p className="text-sm text-gray-300">{order.response}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <Package size={48} className="mx-auto mb-2 opacity-30" />
          <p>Nenhum pedido ainda</p>
          <p className="text-xs mt-2 text-gray-600">Aguarde clientes solicitarem orçamentos</p>
        </div>
      )}

      {selectedOrder && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 animate-in slide-in-from-bottom-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-xl">Responder Pedido</h3>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400"><X size={24} /></button>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg mb-4">
              <p className="text-sm text-gray-700">{selectedOrder.message}</p>
            </div>
            <form onSubmit={handleSubmit}>
              <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Digite seu orçamento e disponibilidade..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm h-32 resize-none mb-4"
                required
              />
              <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl">
                Enviar Resposta
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const ProPlans = ({ currentPlan, onUpgrade }) => (
  <div className="px-4 pt-4 pb-24">
    <h2 className="font-bold text-xl mb-2 text-gray-800">Planos & Assinaturas</h2>
    <p className="text-sm text-gray-500 mb-6">Escolha o plano ideal para crescer seu negócio</p>
    <div className="space-y-4">
      {PLANS.map(plan => (
        <div key={plan.id} className={`bg-white rounded-2xl shadow-sm border-2 p-5 ${currentPlan === plan.id ? 'border-purple-500 ring-2 ring-purple-100' : 'border-gray-100'}`}>
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-lg text-gray-900">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-gray-900">R$ {plan.price}</span>
                {plan.price > 0 && <span className="text-sm text-gray-500">/mês</span>}
              </div>
            </div>
            {currentPlan === plan.id && (
              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 size={12} /> Ativo
              </span>
            )}
          </div>
          <ul className="space-y-2 mb-4">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
          {currentPlan !== plan.id && (
            <button onClick={() => onUpgrade(plan.id)} className="w-full bg-purple-600 text-white font-bold py-3 rounded-xl">
              {plan.price === 0 ? 'Escolher Plano' : 'Fazer Upgrade'}
            </button>
          )}
        </div>
      ))}
    </div>
  </div>
);

const ProEditor = ({ myProfile, onUpdateProfile }) => {
  const [formData, setFormData] = useState({
    minPrice: myProfile.minPrice,
    availableNow: myProfile.availableNow,
    description: myProfile.description
  });

  const handleChange = (field, value) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onUpdateProfile({ ...myProfile, ...newData });
  };

  return (
    <div className="px-4 pt-4 pb-24">
      <h2 className="font-bold text-lg text-gray-800 mb-4">Editar Perfil Público</h2>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
          <div className="flex gap-3 items-center">
            <div className={`p-2 rounded-full ${formData.availableNow ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'}`}>
              <Clock size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">Disponível Hoje?</p>
              <p className="text-xs text-gray-500">Aparece com destaque de urgência</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={formData.availableNow} onChange={(e) => handleChange('availableNow', e.target.checked)} />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
          </label>
        </div>
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Preço Mínimo (R$)</label>
          <input
            type="number"
            value={formData.minPrice}
            onChange={(e) => handleChange('minPrice', Number(e.target.value))}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-bold text-gray-800 outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Bio Curta</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-700 outline-none focus:border-purple-500 h-24 resize-none"
          />
        </div>
      </div>
    </div>
  );
};

// ===============================
// UPLOAD DE TRABALHOS (VIDEOMAKER)
// ===============================

const ProUpload = ({ myProfile, onAddWork }) => {
  const [showModal, setShowModal] = useState(false);
  const [newWork, setNewWork] = useState({
    title: '',
    description: '',
    category: 'comercial',
    imageUrl: '',
    videoUrl: '',
    imageFile: null,
    videoFile: null,
    likes: 0,
    views: 0
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewWork({ ...newWork, imageUrl: reader.result, imageFile: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewWork({ ...newWork, videoUrl: reader.result, videoFile: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newWork.title || !newWork.imageUrl) return;
    
    const work = {
      id: Date.now(),
      ...newWork,
      createdAt: new Date().toISOString()
    };
    
    onAddWork(work);
    setShowModal(false);
    setNewWork({ title: '', description: '', category: 'comercial', imageUrl: '', videoUrl: '', imageFile: null, videoFile: null, likes: 0, views: 0 });
  };

  const works = myProfile?.works || [];

  return (
    <div className="px-4 pt-4 pb-24 bg-slate-900 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-xl text-white">Meus Trabalhos</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-lg"
        >
          <Video size={18} /> Novo Trabalho
        </button>
      </div>

      {works.length > 0 ? (
        <div className="grid grid-cols-3 gap-1">
          {works.map((work) => (
            <div key={work.id} className="aspect-square bg-slate-800 rounded-lg overflow-hidden relative group cursor-pointer">
              <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="text-white text-center">
                  <div className="flex items-center justify-center gap-3 text-sm">
                    <span className="flex items-center gap-1"><Heart size={16} /> {work.likes}</span>
                    <span className="flex items-center gap-1"><Eye size={16} /> {work.views}</span>
                  </div>
                </div>
              </div>
              {work.videoUrl && (
                <div className="absolute top-2 right-2">
                  <Play size={16} className="text-white drop-shadow-lg" />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <Video size={48} className="mx-auto mb-3 opacity-20" />
          <p className="mb-2">Nenhum trabalho ainda</p>
          <button 
            onClick={() => setShowModal(true)}
            className="text-orange-600 font-bold text-sm"
          >
            Adicionar primeiro trabalho
          </button>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-[70] bg-black/50 flex items-end animate-in fade-in">
          <div className="bg-white w-full rounded-t-3xl p-6 animate-in slide-in-from-bottom-10 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-xl text-gray-900">Adicionar Trabalho</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Título</label>
                <input
                  type="text"
                  value={newWork.title}
                  onChange={(e) => setNewWork({ ...newWork, title: e.target.value })}
                  placeholder="Ex: Vídeo Institucional Empresa X"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Tipo de Vídeo</label>
                <select
                  value={newWork.category}
                  onChange={(e) => setNewWork({ ...newWork, category: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-orange-500"
                >
                  {VIDEO_TYPES.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Descrição</label>
                <textarea
                  value={newWork.description}
                  onChange={(e) => setNewWork({ ...newWork, description: e.target.value })}
                  placeholder="Descreva o projeto..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm h-24 resize-none outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Imagem/Thumbnail *</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="imageUpload"
                    required={!newWork.imageUrl}
                  />
                  <label 
                    htmlFor="imageUpload"
                    className="w-full bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl py-8 px-4 flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 transition-all"
                  >
                    {newWork.imageUrl ? (
                      <div className="relative w-full">
                        <img src={newWork.imageUrl} alt="Preview" className="w-full h-40 object-cover rounded-lg" />
                        <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                          Trocar
                        </div>
                      </div>
                    ) : (
                      <>
                        <ImageIcon size={32} className="text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 font-medium">Toque para selecionar imagem</p>
                        <p className="text-xs text-gray-400 mt-1">JPG, PNG ou WEBP</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Vídeo (Opcional)</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                    id="videoUpload"
                  />
                  <label 
                    htmlFor="videoUpload"
                    className="w-full bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl py-6 px-4 flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 transition-all"
                  >
                    {newWork.videoFile ? (
                      <div className="text-center">
                        <Play size={32} className="text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-700 font-medium">{newWork.videoFile.name}</p>
                        <p className="text-xs text-gray-400 mt-1">Toque para trocar</p>
                      </div>
                    ) : (
                      <>
                        <Play size={28} className="text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 font-medium">Toque para selecionar vídeo</p>
                        <p className="text-xs text-gray-400 mt-1">MP4, MOV ou AVI</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2"
              >
                <Upload size={20} />
                Publicar Trabalho
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ===============================
// PERFIL ESTILO INSTAGRAM (VIDEOMAKER)
// ===============================

const ProProfile = ({ myProfile, onEditProfile }) => {
  const [activeTab, setActiveTab] = useState('grid');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({
    name: myProfile?.name || '',
    bio: myProfile?.bio || myProfile?.description || '',
    image: myProfile?.image || ''
  });
  const works = myProfile?.works || [];
  
  const stats = {
    posts: works.length,
    projects: myProfile?.projectsCount || 0,
    experience: myProfile?.experienceYears || 0,
    rating: myProfile?.rating || 0
  };

  // Se não tem perfil cadastrado ainda
  if (!myProfile) {
    return (
      <div className="pb-24 bg-slate-900 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <User size={48} className="text-gray-500" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Perfil não encontrado</h2>
          <p className="text-gray-400 mb-4">Parece que você ainda não completou seu cadastro.</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-xl"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    onEditProfile({ 
      ...myProfile, 
      name: editForm.name, 
      bio: editForm.bio,
      description: editForm.bio,
      image: editForm.image 
    });
    setIsEditingProfile(false);
  };

  if (isEditingProfile) {
    return (
      <div className="pb-24 bg-slate-900 min-h-screen">
        <div className="sticky top-0 bg-slate-800 border-b border-slate-700 px-4 py-3 flex justify-between items-center z-10">
          <button onClick={() => setIsEditingProfile(false)} className="text-gray-300">Cancelar</button>
          <h2 className="font-bold text-white">Editar Perfil</h2>
          <button onClick={handleSaveProfile} className="text-orange-500 font-bold">Salvar</button>
        </div>

        <div className="p-4">
          {/* Foto de Perfil */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-2">
              {editForm.image ? (
                <img src={editForm.image} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-slate-700 shadow-lg" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center text-white font-bold text-3xl shadow-lg border-4 border-slate-700">
                  {editForm.name[0]?.toUpperCase() || 'U'}
                </div>
              )}
              <label className="absolute bottom-0 right-0 bg-orange-600 text-white p-2 rounded-full cursor-pointer hover:bg-orange-700 shadow-lg">
                <Camera size={16} />
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
            <p className="text-xs text-gray-400">Toque para alterar a foto</p>
          </div>

          {/* Nome */}
          <div className="mb-4">
            <label className="text-sm font-bold text-gray-300 mb-2 block">Nome</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 outline-none focus:border-orange-500 text-white"
              placeholder="Seu nome"
            />
          </div>

          {/* Bio */}
          <div className="mb-4">
            <label className="text-sm font-bold text-gray-300 mb-2 block">Bio</label>
            <textarea
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 outline-none focus:border-orange-500 h-32 resize-none text-white"
              placeholder="Conte sobre você e seu trabalho..."
            />
            <p className="text-xs text-gray-400 mt-1">{editForm.bio.length}/150 caracteres</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 bg-slate-900 min-h-screen text-white">
      {/* Header */}
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-xl flex items-center gap-2">
            {myProfile.name}
            {myProfile.isVerified && <CheckCircle size={18} className="text-blue-400" />}
          </h2>
          <button 
            onClick={() => setIsEditingProfile(true)}
            className="text-gray-300 hover:text-white"
          >
            <Settings size={20} />
          </button>
        </div>

        {/* Avatar e Stats */}
        <div className="flex items-center gap-4 mb-4">
          {myProfile.image ? (
            <img src={myProfile.image} alt={myProfile.name} className="w-20 h-20 rounded-full object-cover border-4 border-slate-700 shadow-lg" />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center text-white font-bold text-2xl shadow-lg border-4 border-slate-700">
              {myProfile.name[0].toUpperCase()}
            </div>
          )}
          
          <div className="flex-1 flex justify-around text-center">
            <div>
              <div className="font-bold text-xl">{stats.posts}</div>
              <div className="text-xs text-gray-400">posts</div>
            </div>
            <div>
              <div className="font-bold text-xl">{stats.projects}</div>
              <div className="text-xs text-gray-400">projetos</div>
            </div>
            <div>
              <div className="font-bold text-xl">{stats.experience}a</div>
              <div className="text-xs text-gray-400">experiência</div>
            </div>
            <div>
              <div className="font-bold text-xl">{stats.rating}</div>
              <div className="text-xs text-gray-400">avaliação</div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-4">
          <h3 className="font-bold text-sm mb-1">{myProfile.name}</h3>
          <p className="text-sm text-gray-300 mb-2">{myProfile.bio || myProfile.description}</p>
          <div className="flex flex-wrap gap-1 mb-2">
            {myProfile.tags?.map((tag, i) => (
              <span key={i} className="text-xs text-orange-400 font-medium">#{tag}</span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <MapPin size={14} /> {myProfile.city}, {myProfile.state}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4">
          <button 
            onClick={() => setIsEditingProfile(true)}
            className="flex-1 bg-slate-700 hover:bg-slate-600 font-bold py-2 rounded-lg text-sm"
          >
            Editar Perfil
          </button>
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: myProfile.name,
                  text: `Confira o perfil de ${myProfile.name} no VideoMap!`,
                  url: window.location.href
                });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copiado para a área de transferência!');
              }
            }}
            className="flex-1 bg-slate-700 hover:bg-slate-600 font-bold py-2 rounded-lg text-sm"
          >
            Compartilhar
          </button>
        </div>

        {/* Highlights/Stories Placeholder */}
        <div className="flex gap-4 mb-4 overflow-x-auto pb-2">
          {['Reels', 'Casamentos', 'Drone', 'Comercial'].map((highlight, i) => (
            <button 
              key={i} 
              onClick={() => {
                const worksInCategory = works.filter(w => 
                  w.category === highlight.toLowerCase() || 
                  w.category === (highlight === 'Comercial' ? 'comercial' : highlight.toLowerCase())
                );
                if (worksInCategory.length > 0) {
                  alert(`📂 ${highlight}\n\n${worksInCategory.length} trabalho(s) nesta categoria`);
                } else {
                  alert(`📂 ${highlight}\n\nAinda não há trabalhos nesta categoria`);
                }
              }}
              className="flex flex-col items-center min-w-[70px]"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center mb-1 border-2 border-orange-400">
                <Video size={20} className="text-gray-700" />
              </div>
              <span className="text-xs text-gray-300">{highlight}</span>
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700">
          <button
            onClick={() => setActiveTab('grid')}
            className={`flex-1 py-3 text-center ${activeTab === 'grid' ? 'border-b-2 border-white' : ''}`}
          >
            <div className="inline-flex items-center justify-center w-6 h-6">
              <div className="grid grid-cols-3 gap-[2px]">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className={`w-[3px] h-[3px] ${activeTab === 'grid' ? 'bg-white' : 'bg-gray-500'}`}></div>
                ))}
              </div>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('reels')}
            className={`flex-1 py-3 text-center ${activeTab === 'reels' ? 'border-b-2 border-white' : ''}`}
          >
            <Play size={24} className={`mx-auto ${activeTab === 'reels' ? 'text-white' : 'text-gray-500'}`} />
          </button>
          <button
            onClick={() => setActiveTab('tagged')}
            className={`flex-1 py-3 text-center ${activeTab === 'tagged' ? 'border-b-2 border-white' : ''}`}
          >
            <User size={24} className={`mx-auto ${activeTab === 'tagged' ? 'text-white' : 'text-gray-500'}`} />
          </button>
        </div>
      </div>

      {/* Grid de Posts - Agora HORIZONTAL */}
      {activeTab === 'grid' && (
        <div className="px-4 pb-4 space-y-4">
          {works.length > 0 ? (
            works.map((work) => (
              <div key={work.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-lg">
                <img src={work.imageUrl} alt={work.title} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-white text-lg">{work.title}</h3>
                      <p className="text-gray-400 text-sm">{work.description}</p>
                    </div>
                    {work.videoUrl && (
                      <button className="ml-2 w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                        <Play size={18} className="text-white fill-white" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye size={16} /> {work.views || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart size={16} /> {work.likes || 0}
                    </span>
                    <span className="px-2 py-1 bg-slate-700 rounded-full text-xs text-orange-400">
                      #{work.category}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 text-gray-500">
              <Camera size={48} className="mx-auto mb-3 opacity-30" />
              <p className="mb-2">Nenhum post ainda</p>
              <p className="text-sm text-gray-600">Comece adicionando seus trabalhos</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'reels' && (
        <div className="grid grid-cols-3 gap-[2px]">
          {works.filter(w => w.videoUrl).length > 0 ? (
            works.filter(w => w.videoUrl).map((work) => (
              <div key={work.id} className="aspect-[9/16] bg-slate-800 relative cursor-pointer">
                <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-2 left-2 text-white text-xs flex items-center gap-1">
                  <Play size={14} className="fill-white" /> {work.views}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-20 text-gray-500">
              <Play size={48} className="mx-auto mb-3 opacity-30" />
              <p>Nenhum reel ainda</p>
              <p className="text-xs mt-2 text-gray-600">Seus vídeos em formato vertical aparecerão aqui</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'tagged' && (
        <div className="text-center py-20 text-gray-500">
          <User size={48} className="mx-auto mb-3 opacity-30" />
          <p>Nenhuma marcação ainda</p>
          <p className="text-xs mt-2 text-gray-600">Trabalhos onde você foi marcado aparecerão aqui</p>
        </div>
      )}
    </div>
  );
};

// ===============================
// APP PRINCIPAL
// ===============================

const App = () => {
  // Inicializar estados com dados do localStorage se disponíveis
  const savedAuth = loadFromStorage(STORAGE_KEYS.AUTH, null);
  const savedClientCity = loadFromStorage('videomap_client_city', null);
  
  const [authUser, setAuthUser] = useState(savedAuth);
  const [userRole, setUserRole] = useState(savedAuth?.role || null);
  const [clientCity, setClientCity] = useState(savedClientCity);
  const [showOnboarding, setShowOnboarding] = useState(!savedAuth && !savedClientCity);
  const [professionals, setProfessionals] = useState(() => loadFromStorage(STORAGE_KEYS.PROFESSIONALS, INITIAL_PROFESSIONALS));
  const [orders, setOrders] = useState(() => loadFromStorage(STORAGE_KEYS.ORDERS, []));
  const [favorites, setFavorites] = useState(() => loadFromStorage(STORAGE_KEYS.FAVORITES, []));

  // Estados Cliente
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPro, setSelectedPro] = useState(null);
  const [clientTab, setClientTab] = useState('home');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({ 
    state: savedClientCity?.state || '', 
    city: savedClientCity?.city || '', 
    availableNow: false,
    videoType: '',
    minPrice: '',
    maxPrice: '',
    minRating: 0
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showQuoteModal, setShowQuoteModal] = useState(null);

  // Estados Pro
  const [proTab, setProTab] = useState('profile');

  // Título do site
  useEffect(() => {
    document.title = 'VideoMap - Marketplace Audiovisual';
  }, []);

  // Remover useEffect desnecessário - estados já inicializados com localStorage

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROFESSIONALS, professionals);
  }, [professionals]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
  }, [favorites]);

  const handleLogin = (userData) => {
    setAuthUser(userData);
    setUserRole(userData.role);
    setShowOnboarding(false);
  };

  const handleSelectCity = (cityData) => {
    setClientCity(cityData);
    setUserRole('client');
    setFilters(prev => ({ ...prev, state: cityData.state, city: cityData.city }));
    setShowOnboarding(false);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
    localStorage.removeItem('videomap_client_city');
    setAuthUser(null);
    setClientCity(null);
    setUserRole(null);
    setShowOnboarding(true);
  };

  const handleRequestQuote = (data) => {
    const newOrder = {
      id: Date.now(),
      clientId: authUser?.id || Date.now(), // Gera ID temporário se não tiver authUser
      clientName: authUser?.name || 'Anônimo',
      professionalId: data.professionalId,
      message: data.message,
      status: 'pending',
      createdAt: new Date().toISOString(),
      response: null
    };
    setOrders(prev => [newOrder, ...prev]);
    alert('✅ Pedido enviado! O profissional receberá sua solicitação.');
  };

  const handleRespondOrder = (orderId, response) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status: 'accepted', response } : order
    ));
    alert('✅ Resposta enviada ao cliente!');
  };

  const filteredPros = useMemo(() => {
    return professionals.filter(pro => {
      if (activeCategory !== 'all' && pro.category !== activeCategory) return false;
      if (filters.state && pro.state !== filters.state) return false;
      if (filters.city && pro.city !== filters.city) return false;
      if (filters.availableNow && !pro.availableNow) return false;
      
      // Filtro de tipo de vídeo
      if (filters.videoType) {
        const hasVideoType = pro.works?.some(work => work.category === filters.videoType) || 
                             pro.category === filters.videoType;
        if (!hasVideoType) return false;
      }
      
      // Filtro de preço
      if (filters.minPrice && pro.minPrice < Number(filters.minPrice)) return false;
      if (filters.maxPrice && pro.minPrice > Number(filters.maxPrice)) return false;
      
      // Filtro de avaliação
      if (filters.minRating && pro.rating < filters.minRating) return false;
      
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return pro.name.toLowerCase().includes(query) ||
               pro.tags.some(tag => tag.toLowerCase().includes(query)) ||
               pro.city.toLowerCase().includes(query);
      }
      return true;
    });
  }, [activeCategory, filters, searchQuery, professionals]);

  const myOrders = userRole === 'client'
    ? orders.filter(o => o.clientId === authUser?.id)
    : orders.filter(o => o.professionalId === authUser?.id);

  // Encontrar perfil do profissional autenticado baseado no email
  const myProProfile = professionals.find(p => p.email === authUser?.email);
  
  const handleUpdateProProfile = (updatedProfile) => {
    setProfessionals(prev => prev.map(p => p.email === authUser?.email ? updatedProfile : p));
  };

  const handleAddWork = (work) => {
    setProfessionals(prev => prev.map(p => 
      p.email === authUser?.email ? { ...p, works: [...(p.works || []), work] } : p
    ));
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const clientNotifications = myOrders.filter(o => o.status === 'accepted' && !o.read).length;
  const proNotifications = myOrders.filter(o => o.status === 'pending').length;

  // RENDERIZAÇÃO
  if (showOnboarding) {
    return <OnboardingScreen onSelectMode={(mode) => { 
      if (mode === 'client') {
        // Cliente vai para seleção de cidade
        setShowOnboarding(false);
      } else {
        // Profissional vai para tela de login
        setUserRole(mode); 
        setShowOnboarding(false); 
      }
    }} />;
  }

  // Se é profissional mas não está autenticado, mostrar tela de login
  if (userRole === 'pro' && !authUser) {
    return <AuthScreen mode={userRole} onLogin={handleLogin} />;
  }

  // Se é cliente mas não selecionou cidade, mostrar seleção de cidade
  if (userRole === 'client' && !clientCity) {
    return <CitySelectorScreen onSelectCity={handleSelectCity} />;
  }

  // MODO PROFISSIONAL
  if (userRole === 'pro') {
    const stats = {
      views: 1200,
      requests: myOrders.length
    };

    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <ProHeader onLogout={handleLogout} user={authUser} notifications={proNotifications} />
        <main>
          {proTab === 'profile' && <ProProfile myProfile={myProProfile} onEditProfile={() => setProTab('edit')} />}
          {proTab === 'dashboard' && <ProDashboard stats={stats} onNavigateToPlans={() => setProTab('plans')} />}
          {proTab === 'upload' && <ProUpload myProfile={myProProfile} onAddWork={handleAddWork} />}
          {proTab === 'orders' && <ProOrders orders={myOrders} onRespond={handleRespondOrder} />}
          {proTab === 'edit' && <ProEditor myProfile={myProProfile} onUpdateProfile={handleUpdateProProfile} />}
          {proTab === 'plans' && <ProPlans currentPlan={myProProfile.plan} onUpgrade={(plan) => alert(`Upgrade para ${plan} em desenvolvimento!`)} />}
        </main>
        <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100 pb-safe pt-2 px-4 flex justify-around items-end z-40 pb-4">
          <button onClick={() => setProTab('profile')} className={`flex flex-col items-center gap-1 w-16 ${proTab === 'profile' ? 'text-purple-600' : 'text-gray-400'}`}>
            <User size={22} /><span className="text-[10px] font-medium">Perfil</span>
          </button>
          <button onClick={() => setProTab('upload')} className={`flex flex-col items-center gap-1 w-16 ${proTab === 'upload' ? 'text-purple-600' : 'text-gray-400'}`}>
            <Upload size={22} /><span className="text-[10px] font-medium">Upload</span>
          </button>
          <button onClick={() => setProTab('orders')} className={`flex flex-col items-center gap-1 w-16 relative ${proTab === 'orders' ? 'text-purple-600' : 'text-gray-400'}`}>
            <Package size={22} />
            {proNotifications > 0 && <span className="absolute top-0 right-4 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{proNotifications}</span>}
            <span className="text-[10px] font-medium">Pedidos</span>
          </button>
          <button onClick={() => setProTab('dashboard')} className={`flex flex-col items-center gap-1 w-16 ${proTab === 'dashboard' ? 'text-purple-600' : 'text-gray-400'}`}>
            <BarChart3 size={22} /><span className="text-[10px] font-medium">Stats</span>
          </button>
          <button onClick={() => setProTab('plans')} className={`flex flex-col items-center gap-1 w-16 ${proTab === 'plans' ? 'text-purple-600' : 'text-gray-400'}`}>
            <Zap size={22} /><span className="text-[10px] font-medium">Planos</span>
          </button>
        </nav>
      </div>
    );
  }

  // MODO CONTRATANTE
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans pb-20 relative">
      <Header
        onToggleFilter={() => setIsFilterOpen(!isFilterOpen)}
        activeFilters={filters}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        notifications={clientNotifications}
      />
      <FilterBar filters={filters} setFilters={setFilters} isOpen={isFilterOpen} setIsOpen={setIsFilterOpen} />

      {clientTab === 'home' && (
        <main onClick={() => isFilterOpen && setIsFilterOpen(false)}>
          <div className="px-4 mt-4">
            <div className="bg-gradient-to-r from-slate-800 to-blue-900 rounded-xl p-5 text-white shadow-lg relative overflow-hidden border border-slate-700">
              <div className="relative z-10">
                <h2 className="font-bold text-lg mb-1">Encontre o videomaker ideal</h2>
                <p className="text-gray-300 text-xs mb-3 w-3/4">Profissionais verificados e prontos para gravar</p>
              </div>
              <div className="absolute -right-6 -bottom-8 w-32 h-32 bg-orange-600 rounded-full opacity-30 blur-xl"></div>
            </div>
          </div>
          <div className="flex overflow-x-auto px-4 py-4 gap-4 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`flex flex-col items-center min-w-[70px] transition-all ${activeCategory === cat.id ? 'opacity-100 scale-105' : 'opacity-60'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-2 shadow-sm border ${activeCategory === cat.id ? 'bg-orange-600 text-white border-orange-600' : 'bg-slate-800 text-gray-300 border-slate-700'}`}>{cat.icon}</div>
                <span className={`text-[10px] font-bold ${activeCategory === cat.id ? 'text-orange-400' : 'text-gray-400'}`}>{cat.name}</span>
              </button>
            ))}
          </div>
          <div className="px-4 pb-2">
            <h2 className="font-bold text-lg flex items-center gap-2 mb-4 text-white">
              {searchQuery ? 'Resultados da busca' : (activeCategory === 'all' ? 'Profissionais' : CATEGORIES.find(c => c.id === activeCategory)?.name)}
              <span className="text-gray-400 text-xs font-normal">({filteredPros.length})</span>
            </h2>
            {filteredPros.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {filteredPros.map((pro) => (
                  <ProfessionalCard key={pro.id} pro={pro} onClick={setSelectedPro} isFavorite={favorites.includes(pro.id)} onToggleFavorite={toggleFavorite} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <Search className="text-gray-500 mx-auto mb-3" size={48} />
                <h3 className="font-bold text-white">Nenhum profissional encontrado</h3>
                <button onClick={() => { setFilters({ state: '', city: '', availableNow: false, videoType: '', minPrice: '', maxPrice: '', minRating: 0 }); setSearchQuery(''); }} className="mt-4 text-orange-500 text-sm font-bold">Limpar filtros</button>
              </div>
            )}
          </div>
        </main>
      )}

      {clientTab === 'orders' && <OrdersTab orders={myOrders} professionals={professionals} />}
      {clientTab === 'favorites' && (
        <div className="pb-24 pt-4 px-4">
          <h2 className="font-bold text-xl mb-4 text-white">Meus Favoritos ({favorites.length})</h2>
          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {professionals.filter(p => favorites.includes(p.id)).map(pro => (
                <ProfessionalCard key={pro.id} pro={pro} onClick={setSelectedPro} isFavorite={true} onToggleFavorite={toggleFavorite} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <Heart size={48} className="mx-auto mb-2 opacity-20" />
              <p>Nenhum favorito ainda</p>
            </div>
          )}
        </div>
      )}
      {clientTab === 'account' && <AccountTab user={authUser} onLogout={handleLogout} onUpdateUser={(updatedData) => setAuthUser({ ...authUser, ...updatedData })} />}

      <nav className="fixed bottom-0 w-full bg-slate-800 border-t border-slate-700 pb-safe pt-2 px-6 flex justify-around items-end z-40 pb-4">
        <button onClick={() => setClientTab('home')} className={`flex flex-col items-center gap-1 w-16 ${clientTab === 'home' ? 'text-orange-500' : 'text-gray-400'}`}>
          <Home size={22} /><span className="text-[10px] font-medium">Início</span>
        </button>
        <button onClick={() => setClientTab('orders')} className={`flex flex-col items-center gap-1 w-16 relative ${clientTab === 'orders' ? 'text-orange-500' : 'text-gray-400'}`}>
          <Package size={22} />
          {clientNotifications > 0 && <span className="absolute -top-1 right-3 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{clientNotifications}</span>}
          <span className="text-[10px] font-medium">Pedidos</span>
        </button>
        <button onClick={() => setClientTab('favorites')} className={`flex flex-col items-center gap-1 w-16 ${clientTab === 'favorites' ? 'text-orange-500' : 'text-gray-400'}`}>
          <Heart size={22} /><span className="text-[10px] font-medium">Favoritos</span>
        </button>
        <button onClick={() => setClientTab('account')} className={`flex flex-col items-center gap-1 w-16 ${clientTab === 'account' ? 'text-orange-500' : 'text-gray-400'}`}>
          <User size={22} /><span className="text-[10px] font-medium">Conta</span>
        </button>
      </nav>

      {selectedPro && (
        <ModalDetail
          pro={selectedPro}
          onClose={() => setSelectedPro(null)}
          isFavorite={favorites.includes(selectedPro.id)}
          onToggleFavorite={toggleFavorite}
          onRequestQuote={(pro) => { setShowQuoteModal(pro); setSelectedPro(null); }}
        />
      )}
      {showQuoteModal && (
        <QuoteRequestModal
          pro={showQuoteModal}
          onClose={() => setShowQuoteModal(null)}
          onSubmit={handleRequestQuote}
        />
      )}
    </div>
  );
};

export default App;
