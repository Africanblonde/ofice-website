import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import matter from 'gray-matter';
import Markdown from 'react-markdown';
import { Buffer } from 'buffer';

// Shim Buffer and global for browser environments (gray-matter dependency)
if (typeof window !== 'undefined') {
  (window as any).global = window;
  (window as any).Buffer = Buffer;
}
import { 
  Search, 
  ArrowRight, 
  Trees, 
  Droplets, 
  Brain, 
  GraduationCap, 
  CheckCircle2, 
  History, 
  Mountain, 
  ExternalLink,
  Handshake,
  Award,
  Leaf,
  Globe,
  Users,
  ShieldAlert,
  Sprout,
  Truck,
  Mail,
  MapPin,
  Phone,
  BookOpen,
  Target,
  MessageSquare,
  Heart
} from 'lucide-react';

// --- Types & Context ---
type Language = 'en' | 'pt';

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  excerpt: string;
  body: string;
}

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const useLang = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLang must be used within LanguageProvider');
  return context;
};

// --- Translations ---
const translations = {
  en: {
    'nav.about': 'About',
    'nav.operations': 'Operations',
    'nav.sustainability': 'Sustainability',
    'nav.products': 'Products',
    'nav.media': 'Media',
    'nav.contact': 'Contact',
    'nav.blog': 'Blog',
    'nav.social': 'Social Responsibility',
    'nav.careers': 'Careers',
    'hero.badge': 'Legacy of the Living',
    'hero.title': 'Cultivating ecological integrity for a multi-generational future.',
    'hero.subtitle': 'Our stewardship model bridges the gap between industrial necessity and environmental preservation.',
    'metrics.label': 'Metrics of Impact',
    'metrics.title': 'Environmental Sequestration',
    'metrics.desc': 'Quantifying our commitment to the Earth\'s climate stability and biological diversity.',
    'carbon.audit': 'VIEW DETAILED CARBON AUDIT',
    'carbon.stat': 'Total carbon sequestered across our managed territories in the last fiscal decade.',
    'bio.title': 'Biodiversity Indices',
    'bio.desc': 'We monitor 42 indicator species to ensure our silviculture practices mimic natural ecosystem disturbances.',
    'bio.habitat': 'Habitat Connectivity',
    'community.label': 'Community & Social',
    'community.title': 'Reciprocal Stewardship',
    'community.desc': 'We believe that a healthy forest is inseparable from a healthy community. Our social responsibility projects are designed to create lasting economic value.',
    'community.quote': '"OLC88 doesn\'t just manage trees; they manage the future of our village\'s heritage."',
    'community.elder': 'Elias Thorne, District Elder',
    'partnership.title': 'Equitable Partnerships',
    'partnership.desc': 'Direct profit-sharing with indigenous land-guardians and local cooperatives.',
    'academy.title': 'Silviculture Academy',
    'academy.desc': 'Training the next generation of foresters in climate-resilient harvesting techniques.',
    'newsletter.title': 'Receive our Annual Stewardship Report',
    'newsletter.desc': 'An in-depth analysis of our ecological performance, community projects, and industrial innovations.',
    'newsletter.button': 'Register',
    'newsletter.placeholder': 'Institutional Email',
    'footer.copy': '© 2024 OLC88 Lda. BUILT UPON THE PRINCIPLES OF LONGEVITY AND ENVIRONMENTAL INTEGRITY.',
    'footer.links': 'Quick Links',
    'footer.company': 'Company',
    'footer.plantation': 'Plantation',
    'footer.impact': 'Environmental Impact',
    'footer.export': 'Export/Industrial',
    'footer.partners': 'Partners',
    'home.impact': '1.2M Tons',
    'home.watershed': 'Hectares Watershed Protected',
    'home.excellence': 'Standard of Excellence',
    'home.chemical': 'Synthetic Chemical Usage',
    'blog.title': 'Institutional Journal',
    'blog.subtitle': 'Chronicles of stewardship, ecological research, and industrial transformation.',
    'social.title': 'Social Responsibility',
    'social.subtitle': 'Our commitment to human flourishing alongside ecological preservation.',
    'careers.title': 'Join the Canopy',
    'careers.subtitle': 'Forge a career at the intersection of technology, tradition, and environmental science.',
    'blog.latest': 'Latest Updates',
    'blog.readMore': 'Read More',
    'blog.empty': 'No blog posts found.',
    'blog.loading': 'Loading chronicles...'
  },
  pt: {
    'nav.about': 'Sobre',
    'nav.operations': 'Operações',
    'nav.sustainability': 'Sustentabilidade',
    'nav.products': 'Produtos',
    'nav.media': 'Media',
    'nav.contact': 'Contacto',
    'nav.blog': 'Blog',
    'nav.social': 'Responsabilidade Social',
    'nav.careers': 'Carreiras',
    'hero.badge': 'Legado dos Vivos',
    'hero.title': 'Cultivando a integridade ecológica para um futuro multi-geracional.',
    'hero.subtitle': 'O nosso modelo de gestão faz a ponte entre a necessidade industrial e a preservação ambiental.',
    'metrics.label': 'Métricas de Impacto',
    'metrics.title': 'Sequestro Ambiental',
    'metrics.desc': 'Quantificando o nosso compromisso com a estabilidade climática da Terra e a diversidade biológica.',
    'carbon.audit': 'VER AUDITORIA DE CARBONO DETALHADA',
    'carbon.stat': 'Total de carbono sequestrado nos nossos territórios geridos na última década fiscal.',
    'bio.title': 'Índices de Biodiversidade',
    'bio.desc': 'Monitorizamos 42 espécies indicadoras para garantir que as nossas práticas de silvicultura mimetizam as perturbações naturais do ecossistema.',
    'bio.habitat': 'Conetividade de Habitat',
    'community.label': 'Comunidade & Social',
    'community.title': 'Gestão Recíproca',
    'community.desc': 'Acreditamos que uma floresta saudável é inseparável de uma comunidade saudável. Os nossos projetos de responsabilidade social são desenhados para criar valor económico duradouro.',
    'community.quote': '"A OLC88 não se limita a gerir árvores; eles gerem o futuro do património da nossa aldeia."',
    'community.elder': 'Elias Thorne, Ancião do Distrito',
    'partnership.title': 'Parcerias Equitativas',
    'partnership.desc': 'Partilha direta de lucros com guardiões de terras indígenas e cooperativas locais.',
    'academy.title': 'Academia de Silvicultura',
    'academy.desc': 'Formando a próxima geração de silvicultores em técnicas de colheita resilientes ao clima.',
    'newsletter.title': 'Receba o nosso Relatório Anual de Gestão',
    'newsletter.desc': 'Uma análise profunda do nosso desempenho ecológico, projetos comunitários e inovações industriais.',
    'newsletter.button': 'Registar',
    'newsletter.placeholder': 'Email Institucional',
    'footer.copy': '© 2024 OLC88 Lda. CONSTRUÍDO SOBRE OS PRINCÍPIOS DE LONGEVIDADE E INTEGRIDADE AMBIENTAL.',
    'footer.links': 'Links Rápidos',
    'footer.company': 'Empresa',
    'footer.plantation': 'Plantação',
    'footer.impact': 'Impacto Ambiental',
    'footer.export': 'Exportação/Industrial',
    'footer.partners': 'Parceiros',
    'home.impact': '1.2M Toneladas',
    'home.watershed': 'Hectares de Bacia Protegida',
    'home.excellence': 'Padrão de Excelência',
    'home.chemical': 'Uso de Químicos Sintéticos',
    'blog.title': 'Jornal Institucional',
    'blog.subtitle': 'Crónicas de gestão, investigação ecológica e transformação industrial.',
    'social.title': 'Responsabilidade Social',
    'social.subtitle': 'O nosso compromisso com a prosperidade humana a par da preservação ecológica.',
    'careers.title': 'Junte-se à Copa',
    'careers.subtitle': 'Force uma carreira na interseção da tecnologia, tradição e ciência ambiental.',
    'blog.latest': 'Últimas Atualizações',
    'blog.readMore': 'Ler Mais',
    'blog.empty': 'Nenhum post encontrado.',
    'blog.loading': 'Carregando crónicas...'
  }
};

// --- Scroll to Top ---
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Navbar ---
const Navbar = () => {
  const { lang, setLang, t } = useLang();
  return (
    <nav className="sticky top-0 z-50 bg-[#fff8f5]/95 backdrop-blur-md border-b border-stone-200 h-20 w-full font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-full">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-[#061b0e] hover:opacity-80 transition-opacity">
          OLC88 <span className="font-light">Lda</span>
        </Link>
        <div className="hidden lg:flex items-center space-x-8 uppercase font-bold text-[10px] tracking-widest">
          <Link className="text-stone-500 hover:text-[#061b0e] transition-colors" to="/about">{t('nav.about')}</Link>
          <Link className="text-stone-500 hover:text-[#061b0e] transition-colors" to="/operations">{t('nav.operations')}</Link>
          <Link className="text-stone-500 hover:text-[#061b0e] transition-colors" to="/sustainability">{t('nav.sustainability')}</Link>
          <Link className="text-stone-500 hover:text-[#061b0e] transition-colors" to="/social">{t('nav.social')}</Link>
          <Link className="text-stone-500 hover:text-[#061b0e] transition-colors" to="/blog">{t('nav.blog')}</Link>
          <Link className="text-stone-500 hover:text-[#061b0e] transition-colors" to="/contact">{t('nav.contact')}</Link>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center border-2 border-stone-100 rounded-full p-1 bg-white shadow-sm">
            <button 
              onClick={() => setLang('en')}
              className={`flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${lang === 'en' ? 'bg-[#061b0e] text-white shadow-md' : 'text-stone-400 hover:text-[#061b0e]'}`}
            >
              <Globe className={`w-3 h-3 ${lang === 'en' ? 'text-white' : 'text-stone-300'}`} />
              EN
            </button>
            <button 
              onClick={() => setLang('pt')}
              className={`flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${lang === 'pt' ? 'bg-[#061b0e] text-white shadow-md' : 'text-stone-400 hover:text-[#061b0e]'}`}
            >
              <Globe className={`w-3 h-3 ${lang === 'pt' ? 'text-white' : 'text-stone-300'}`} />
              PT
            </button>
          </div>
          <Link to="/careers" className="hidden sm:block bg-[#061b0e] text-white px-6 py-2.5 font-bold text-[10px] uppercase tracking-widest rounded-lg hover:bg-[#1b3022] transition-all">
            {t('nav.careers')}
          </Link>
        </div>
      </div>
    </nav>
  );
};

// --- Generic Header ---
const PageHeader = ({ title, subtitle, bgImage }: { title: string; subtitle: string; bgImage?: string }) => (
  <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-[#061b0e]/60 z-10"></div>
    <img 
      className="absolute inset-0 w-full h-full object-cover" 
      src={bgImage || "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop"}
      alt={title}
    />
    <div className="relative z-20 max-w-7xl px-6 md:px-12 text-center text-white">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-4xl md:text-6xl mb-6 font-medium"
      >
        {title}
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-sans text-lg md:text-xl opacity-90 max-w-2xl mx-auto font-light"
      >
        {subtitle}
      </motion.p>
    </div>
  </section>
);

const SectionHeading = ({ label, title, description }: { label: string; title: string; description?: string }) => (
  <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-stone-200 pb-10">
    <div>
      <span className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-[#765934] mb-3 block">
        {label}
      </span>
      <h2 className="font-serif text-3xl md:text-5xl text-[#061b0e] leading-tight font-medium">{title}</h2>
    </div>
    {description && (
      <p className="font-sans text-sm text-stone-500 max-w-sm mt-6 md:mt-0 leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

// --- Blog Service ---
const useBlogPosts = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/content/blog/posts.json');
        const filenames: string[] = await response.json();
        
        const postPromises = filenames.map(async (filename) => {
          const res = await fetch(`/content/blog/${filename}`);
          const text = await res.text();
          const { data, content } = matter(text);
          return {
            slug: filename.replace('.md', ''),
            title: data.title,
            date: data.date,
            coverImage: data.coverImage,
            excerpt: data.excerpt,
            body: content,
          } as BlogPost;
        });

        const allPosts = await Promise.all(postPromises);
        setPosts(allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return { posts, loading };
};

// --- Pages ---

const BlogPage = () => {
  const { t } = useLang();
  const { posts, loading } = useBlogPosts();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('blog.title')} subtitle={t('blog.subtitle')} bgImage="https://images.unsplash.com/photo-1540331547168-8b63109225b7?q=80&w=2560&auto=format&fit=crop" />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        {loading ? (
          <p className="text-center font-sans font-bold text-stone-400 uppercase tracking-widest">{t('blog.loading')}</p>
        ) : posts.length === 0 ? (
          <p className="text-center font-sans font-bold text-stone-400 uppercase tracking-widest">{t('blog.empty')}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, i) => (
              <Link to={`/blog/${post.slug}`} key={i} className="group cursor-pointer">
                <div className="h-64 overflow-hidden rounded-2xl mb-6">
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex justify-between items-center mb-4 text-[10px] uppercase font-bold tracking-widest text-[#765934]">
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#061b0e] group-hover:text-[#765934] transition-colors leading-tight mb-4">{post.title}</h3>
                <p className="font-sans text-stone-500 text-sm line-clamp-3 leading-relaxed">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
};

const BlogPostDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { posts, loading } = useBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (loading) return <div className="h-screen flex items-center justify-center font-sans uppercase font-bold tracking-widest text-stone-400">Loading...</div>;
  if (!post) return <div className="h-screen flex items-center justify-center font-sans uppercase font-bold tracking-widest text-stone-400">Post not found.</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={post.title} subtitle={new Date(post.date).toLocaleDateString()} bgImage={post.coverImage} />
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-24">
        <div className="prose prose-stone max-w-none font-sans text-lg text-[#434843] leading-relaxed">
          <Markdown>{post.body}</Markdown>
        </div>
      </section>
    </motion.div>
  );
};

const SocialResponsibilityPage = () => {
  const { t, lang } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('social.title')} subtitle={t('social.subtitle')} bgImage="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2560&auto=format&fit=crop" />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeading 
              label={lang === 'en' ? "Commitment" : "Compromisso"} 
              title={lang === 'en' ? "Human-Centric Ecology" : "Ecologia Centrada no Humano"} 
            />
            <div className="space-y-8 font-sans text-lg text-stone-500 leading-relaxed">
              <p>
                {lang === 'en' 
                  ? "At OLC88, we recognize that true sustainability includes the social fabric of the regions we steward. We invest 15% of our operational margin directly into community-led initiatives."
                  : "Na OLC88, reconhecemos que a verdadeira sustentabilidade inclui o tecido social das regiões que gerimos. Investimos 15% da nossa margem operacional diretamente em iniciativas lideradas pela comunidade."}
              </p>
              <div className="flex gap-6 items-start">
                <div className="bg-white p-4 shadow-sm rounded-xl text-[#765934]"><Heart /></div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#061b0e] mb-2 tracking-widest">
                    {lang === 'en' ? "Health & Infrastructure" : "Saúde & Infraestrutura"}
                  </h4>
                  <p className="text-base">
                    {lang === 'en' ? "Building clinics and sustainable water systems in partnership with local elders." : "Construção de clínicas e sistemas de água sustentáveis em parceria com os anciãos locais."}
                  </p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-white p-4 shadow-sm rounded-xl text-[#765934]"><BookOpen /></div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#061b0e] mb-2 tracking-widest">
                    {lang === 'en' ? "Legacy Grants" : "Bolsas de Legado"}
                  </h4>
                  <p className="text-base">
                    {lang === 'en' ? "Educational scholarships for youth pursuing environmental science and traditional crafts." : "Bolsas de estudo para jovens que seguem ciências ambientais e ofícios tradicionais."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden h-[600px] shadow-2xl">
            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2560&auto=format&fit=crop" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const LatestBlogPosts = () => {
  const { t } = useLang();
  const { posts, loading } = useBlogPosts();
  const latestPosts = posts.slice(0, 3);

  if (loading) return <div className="text-center py-10 font-sans uppercase font-bold text-stone-400 tracking-widest">{t('blog.loading')}</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {latestPosts.map((post, i) => (
        <Link to={`/blog/${post.slug}`} key={i} className="group">
          <div className="h-64 overflow-hidden rounded-2xl mb-6">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <h3 className="font-serif text-xl text-[#061b0e] group-hover:text-[#765934] transition-colors mb-3">{post.title}</h3>
          <p className="font-sans text-stone-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#765934] inline-flex items-center gap-2">
            {t('blog.readMore')} <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      ))}
    </div>
  );
};

const HomePage = () => {
  const { t, lang } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#061b0e]/30 z-10"></div>
        <img 
          className="absolute inset-0 w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop"
          alt="Ancient forest"
        />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-20 max-w-7xl px-6 md:px-12 text-center"
        >
          <span className="font-sans text-xs uppercase tracking-[0.3em] font-bold text-[#ffddb6] mb-6 block">
            {t('hero.badge')}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-8 max-w-5xl mx-auto leading-[1.1] font-medium">
            {t('hero.title')}
          </h1>
          <p className="font-sans text-lg md:text-xl text-[#fbf2ed] max-w-3xl mx-auto opacity-90 leading-relaxed font-light">
            {t('hero.subtitle')}
          </p>
        </motion.div>
      </section>

      {/* Latest Blog Updates */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <SectionHeading label={t('nav.blog')} title={t('blog.latest')} description={t('blog.subtitle')} />
        <LatestBlogPosts />
      </section>

      {/* Metrics */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <SectionHeading label={t('metrics.label')} title={t('metrics.title')} description={t('metrics.desc')} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div whileHover={{ y: -8 }} className="md:col-span-2 bg-[#1b3022] rounded-3xl p-10 md:p-14 flex flex-col justify-between text-white relative overflow-hidden group font-sans">
            <div className="z-10">
              <div className="bg-[#fff8f5]/10 w-fit p-3 rounded-xl mb-8"><Leaf className="w-8 h-8 text-[#b4cdb8]" /></div>
              <h3 className="font-serif text-5xl md:text-7xl mb-6 font-medium">{t('home.impact')}</h3>
              <p className="text-lg md:text-xl text-[#b4cdb8] max-w-lg leading-relaxed font-light">{t('carbon.stat')}</p>
            </div>
            <div className="z-10 mt-16">
              <Link to="/sustainability/impact" className="flex items-center gap-2 font-bold text-xs uppercase tracking-[0.2em] hover:gap-6 transition-all group">
                {t('carbon.audit')} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="absolute right-[-10%] bottom-[-10%] opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none"><Leaf className="w-[500px] h-[500px]" /></div>
          </motion.div>
          <motion.div whileHover={{ y: -8 }} className="bg-[#f5ece7] rounded-3xl p-10 border border-stone-200 flex flex-col justify-between h-full font-sans">
            <div className="flex-1">
              <div className="bg-[#765934]/10 w-fit p-3 rounded-xl mb-8"><Trees className="w-8 h-8 text-[#765934]" /></div>
              <h3 className="font-serif text-3xl text-[#061b0e] mb-5 font-medium">{t('bio.title')}</h3>
              <p className="text-[#434843] leading-relaxed text-base">{t('bio.desc')}</p>
            </div>
            <div className="pt-10 border-t border-stone-200 mt-10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400">{t('bio.habitat')}</span>
                <span className="text-xs font-bold text-[#061b0e]">88%</span>
              </div>
              <div className="w-full bg-stone-300 h-1.5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: '88%' }} transition={{ duration: 2, ease: "circOut" }} className="bg-[#061b0e] h-full" />
              </div>
            </div>
          </motion.div>
          {[
            { icon: <Droplets />, val: "14,000+", label: t('home.watershed') },
            { icon: <Award />, val: "FSC Gold", label: t('home.excellence') },
            { icon: <Search />, val: "0%", label: t('home.chemical') }
          ].map((stat, i) => (
            <motion.div key={i} whileHover={{ y: -5 }} className="bg-white border border-stone-200 rounded-3xl p-8 flex items-center gap-6 shadow-sm font-sans">
              <div className="bg-[#fbf2ed] p-4 rounded-xl text-[#061b0e]">{stat.icon}</div>
              <div>
                <span className="font-serif text-2xl block text-[#061b0e] font-medium">{stat.val}</span>
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mt-1 block">{stat.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Community */}
      <section className="bg-[#fbf2ed] py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-[#765934]/20 z-0 hidden lg:block"></div>
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative z-10">
                <img className="rounded-2xl shadow-2xl w-full h-[600px] object-cover" src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2560&auto=format&fit=crop" alt="Staff working" />
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="absolute -bottom-12 right-0 md:right-12 bg-white p-8 md:p-10 shadow-2xl z-20 max-w-sm border border-stone-100 rounded-2xl font-sans">
                  <span className="font-sans text-xs font-bold text-[#765934] mb-4 block uppercase tracking-widest">{lang === 'en' ? 'Local Roots' : 'Raízes Locais'}</span>
                  <p className="text-lg italic text-[#1e1b18] leading-relaxed">{t('community.quote')}</p>
                  <div className="mt-8 flex items-center gap-3"><div className="h-[1px] w-8 bg-stone-300"></div><span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">{t('community.elder')}</span></div>
                </motion.div>
              </motion.div>
            </div>
            <div className="flex flex-col gap-10">
              <SectionHeading label={t('community.label')} title={t('community.title')} />
              <p className="font-sans text-lg text-[#434843] leading-relaxed">{t('community.desc')}</p>
              <div className="space-y-8 mt-4 font-sans">
                <div className="flex gap-6">
                  <div className="bg-white p-4 rounded-xl h-fit border border-stone-100 shadow-sm"><Handshake className="w-6 h-6 text-[#765934]" /></div>
                  <div>
                    <h4 className="text-xs font-bold text-[#061b0e] uppercase tracking-widest mb-2">{t('partnership.title')}</h4>
                    <p className="text-stone-500 leading-relaxed font-light">{t('partnership.desc')}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-white p-4 rounded-xl h-fit border border-stone-100 shadow-sm"><GraduationCap className="w-6 h-6 text-[#765934]" /></div>
                  <div>
                    <h4 className="text-xs font-bold text-[#061b0e] uppercase tracking-widest mb-2">{t('academy.title')}</h4>
                    <p className="text-stone-500 leading-relaxed font-light">{t('academy.desc')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- Operations Detail Pages (Translated Content Wrappers) ---

const DetailPageWrapper = ({ en, pt }: { en: any; pt: any }) => {
  const { lang } = useLang();
  const data = lang === 'en' ? en : pt;
  return <DetailPage title={data.title} label={data.label} content={data.content} bgImage={data.bgImage} />;
};

const DetailPage = ({ title, label, content, bgImage }: { title: string; label: string; content: string; bgImage?: string }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageHeader title={title} subtitle={label} bgImage={bgImage} />
    <section className="max-w-4xl mx-auto px-6 md:px-12 py-24 leading-relaxed font-sans text-lg text-[#434843]">
      <p className="mb-8">{content}</p>
      <p className="mb-8">{label === 'Roots & Vision' || label === 'Raízes & Visão' ? 'Our vision is to expand the boundaries of ethical industrialization.' : 'By implementing these standards, OLC88 continues to lead the industry.'}</p>
      <div className="h-96 rounded-3xl overflow-hidden my-16 bg-stone-200">
        <img src={bgImage || "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop"} className="w-full h-full object-cover" />
      </div>
    </section>
  </motion.div>
);

// --- Language Provider ---
const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('en');
  const t = (key: string) => (translations[lang] as any)[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// --- Operations Subpage Placeholder Content ---
const OperationsMainPage = () => {
  const { lang, t } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('nav.operations')} subtitle={lang === 'en' ? "Managing the Living Infrastructure" : "Gestão da Infraestrutura Viva"} bgImage="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2560&auto=format&fit=crop" />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Trees />, title: lang === 'en' ? "Forest Management" : "Gestão Florestal", link: "/operations/management" },
            { icon: <ShieldAlert />, title: lang === 'en' ? "Fire Protection" : "Proteção Contra Incêndios", link: "/operations/fire" },
            { icon: <Sprout />, title: lang === 'en' ? "Nurseries" : "Viveiros", link: "/operations/nurseries" },
            { icon: <Leaf />, title: lang === 'en' ? "Plantation" : "Plantação", link: "/operations/plantation" },
            { icon: <History />, title: lang === 'en' ? "Replantation" : "Replantação", link: "/operations/replantation" }
          ].map((op, i) => (
            <Link key={i} to={op.link} className="p-12 bg-white border border-stone-200 rounded-3xl hover:bg-[#061b0e] hover:text-white transition-all group font-sans">
              <div className="mb-8 text-[#765934] group-hover:text-[#ffddb6]">{op.icon}</div>
              <h3 className="font-serif text-2xl font-medium">{op.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const SustainabilityMainPage = () => {
  const { lang, t } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('nav.sustainability')} subtitle={lang === 'en' ? "Beyond Compliance" : "Para Além da Conformidade"} bgImage="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2560&auto=format&fit=crop" />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {[
            { icon: <CheckCircle2 />, title: lang === 'en' ? "Sustainability Practices" : "Práticas de Sustentabilidade", path: "/sustainability/practices" },
            { icon: <Users />, title: lang === 'en' ? "Community Relations" : "Relações Comunitárias", path: "/sustainability/relations" },
            { icon: <Leaf />, title: lang === 'en' ? "Environmental Impact" : "Impacto Ambiental", path: "/sustainability/impact" }
          ].map((item, i) => (
            <Link key={i} to={item.path} className="group font-sans">
              <div className="p-10 bg-white border border-stone-200 rounded-3xl mb-8 group-hover:border-[#765934] transition-colors h-64 flex flex-col justify-between">
                <div className="text-[#765934]">{item.icon}</div>
                <h3 className="font-serif text-3xl text-[#061b0e] font-medium">{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const ProductsMainPage = () => {
  const { lang, t } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('nav.products')} subtitle={lang === 'en' ? "Materials for a Circular Economy" : "Materiais para uma Economia Circular"} bgImage="https://images.unsplash.com/photo-1541888941259-77347ae65303?q=80&w=2560&auto=format&fit=crop" />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans">
          <Link to="/products/export" className="group">
            <div className="h-96 rounded-3xl overflow-hidden mb-8">
              <img src="https://images.unsplash.com/photo-1541888941259-77347ae65303?q=80&w=2560&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <h3 className="font-serif text-3xl mb-4 text-[#061b0e]">{lang === 'en' ? "Export / Industrial" : "Exportação / Industrial"}</h3>
            <span className="text-xs font-bold text-[#765934] uppercase tracking-widest inline-flex items-center gap-2">Explore <ArrowRight className="w-4 h-4" /></span>
          </Link>
          <Link to="/products/local" className="group">
            <div className="h-96 rounded-3xl overflow-hidden mb-8">
              <img src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2560&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <h3 className="font-serif text-3xl mb-4 text-[#061b0e]">{lang === 'en' ? "Local Products" : "Produtos Locais"}</h3>
            <span className="text-xs font-bold text-[#765934] uppercase tracking-widest inline-flex items-center gap-2">Explore <ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

const ContactPage = () => {
  const { lang, t } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('nav.contact')} subtitle={lang === 'en' ? "Inquiries & Partnerships" : "Questões & Parcerias"} bgImage="https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?q=80&w=2560&auto=format&fit=crop" />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 font-sans text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div><Mail className="mx-auto mb-4 text-[#765934]" /><p className="font-bold">hello@olc88.lda</p></div>
          <div><Phone className="mx-auto mb-4 text-[#765934]" /><p className="font-bold">+351 21 000 0000</p></div>
          <div><MapPin className="mx-auto mb-4 text-[#765934]" /><p className="font-bold">Lisboa, Portugal</p></div>
        </div>
      </section>
    </motion.div>
  );
};

const FooterLinks = () => {
  const { t } = useLang();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-[10px] tracking-[0.3em] uppercase font-bold text-stone-400">
      <div className="flex flex-col gap-6">
        <h4 className="text-[#061b0e]">{t('footer.links')}</h4>
        <Link className="hover:text-[#061b0e] transition-colors" to="/operations/plantation">{t('footer.plantation')}</Link>
        <Link className="hover:text-[#061b0e] transition-colors" to="/sustainability/impact">{t('footer.impact')}</Link>
        <Link className="hover:text-[#061b0e] transition-colors" to="/products/export">{t('footer.export')}</Link>
        <Link className="hover:text-[#061b0e] transition-colors" to="/partners">{t('footer.partners')}</Link>
      </div>
      <div className="flex flex-col gap-6">
        <h4 className="text-[#061b0e]">{t('footer.company')}</h4>
        <Link className="hover:text-[#061b0e] transition-colors" to="/about">{t('nav.about')}</Link>
        <Link className="hover:text-[#061b0e] transition-colors" to="/social">{t('nav.social')}</Link>
        <Link className="hover:text-[#061b0e] transition-colors" to="/contact">{t('nav.contact')}</Link>
      </div>
    </div>
  );
};

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="bg-stone-50 py-20 md:py-32 border-t border-stone-200 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <Link to="/" className="text-2xl font-bold tracking-tighter text-[#061b0e] mb-8 block">
              OLC88 <span className="font-light">Lda</span>
            </Link>
            <p className="text-[10px] tracking-[0.3em] uppercase text-stone-400 max-w-sm leading-8 font-bold">
              {t('footer.copy')}
            </p>
          </div>
          <FooterLinks />
        </div>
      </div>
    </footer>
  );
};

const Newsletter = () => {
  const { t } = useLang();
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32">
      <div className="bg-white border border-stone-200 rounded-[2rem] p-10 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-16 relative overflow-hidden">
        <div className="max-w-xl text-center lg:text-left relative z-10">
          <h2 className="font-serif text-3xl md:text-4xl text-[#061b0e] mb-5 font-medium">{t('newsletter.title')}</h2>
          <p className="font-sans text-stone-500 text-lg leading-relaxed">{t('newsletter.desc')}</p>
        </div>
        <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-5 relative z-10 font-sans">
          <input className="bg-[#fbf2ed] border-b-2 border-[#061b0e] px-8 py-5 text-base focus:outline-none focus:border-[#765934] transition-colors min-w-[320px] rounded-t-lg" placeholder={t('newsletter.placeholder')} type="email" />
          <button className="bg-[#061b0e] text-white px-10 py-5 font-bold text-xs uppercase tracking-[0.3em] rounded-xl hover:bg-[#1b3022] transition-all whitespace-nowrap shadow-lg">{t('newsletter.button')}</button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#fbf2ed] rounded-full translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      </div>
    </section>
  );
};

const CareersPage = () => {
  const { t, lang } = useLang();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader title={t('careers.title')} subtitle={t('careers.subtitle')} />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 text-center">
        <div className="py-20 border border-stone-100 rounded-3xl bg-white shadow-sm font-sans uppercase tracking-[0.2em] text-stone-400 text-xs font-bold">
          {lang === 'en' ? 'No active institutional openings at this moment.' : 'De momento não existem vagas institucionais ativas.'}
        </div>
      </section>
    </motion.div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-[#fff8f5] selection:bg-[#ffddb6] selection:text-[#061b0e]">
          <Navbar />
          <main>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogPostDetailPage />} />
                <Route path="/social" element={<SocialResponsibilityPage />} />
                <Route path="/about" element={<DetailPageWrapper 
                  en={{ title: "About OLC88", label: "Roots & Vision", content: "OLC88 Lda was founded on the belief that timber industrialization is not inherently antithetic to forest health." }} 
                  pt={{ title: "Sobre a OLC88", label: "Raízes & Visão", content: "A OLC88 Lda foi fundada na crença de que a industrialização da madeira não é inerentemente antitética à saúde florestal." }} 
                />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/sustainability" element={<SustainabilityMainPage />} />
                <Route path="/operations" element={<OperationsMainPage />} />
                <Route path="/products" element={<ProductsMainPage />} />

                {/* Operations Slugs */}
                <Route path="/operations/management" element={<DetailPageWrapper 
                  en={{ title: "Forest Management", label: "Precision Silviculture", content: "Advanced modeling and assessment to guide every decision." }} 
                  pt={{ title: "Gestão Florestal", label: "Silvicultura de Precisão", content: "Modelação e avaliação avançadas para guiar cada decisão." }} 
                />} />
                <Route path="/operations/fire" element={<DetailPageWrapper 
                  en={{ title: "Fire Protection", label: "Ecosystem Safety", content: "Preventative measures and rapid units.", bgImage: "https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=2560&auto=format&fit=crop" }} 
                  pt={{ title: "Proteção Contra Incêndios", label: "Segurança do Ecossistema", content: "Medidas preventivas e unidades rápidas.", bgImage: "https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=2560&auto=format&fit=crop" }} 
                />} />
                <Route path="/operations/nurseries" element={<DetailPageWrapper 
                  en={{ title: "Nurseries", label: "Genetic Diversity", content: "Cultivating resilient species from wild seeds.", bgImage: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2560&auto=format&fit=crop" }} 
                  pt={{ title: "Viveiros", label: "Diversidade Genética", content: "Cultivando espécies resilientes a partir de sementes selvagens.", bgImage: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2560&auto=format&fit=crop" }} 
                />} />
                <Route path="/operations/plantation" element={<DetailPageWrapper 
                  en={{ title: "Plantation", label: "Expansion", content: "Strategic expansion of forest cover.", bgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2560&auto=format&fit=crop" }} 
                  pt={{ title: "Plantação", label: "Expansão", content: "Expansão estratégica da cobertura florestal.", bgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2560&auto=format&fit=crop" }} 
                />} />
                <Route path="/operations/replantation" element={<DetailPageWrapper 
                  en={{ title: "Replantation", label: "Regeneration", content: "Continuous cycle of life in managed zones.", bgImage: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2560&auto=format&fit=crop" }} 
                  pt={{ title: "Replantação", label: "Regeneração", content: "Ciclo contínuo de vida em zonas geridas.", bgImage: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2560&auto=format&fit=crop" }} 
                />} />
                
                {/* Products Slugs */}
                <Route path="/products/export" element={<DetailPageWrapper 
                  en={{ title: "Export / Industrial", label: "Supply Chain", content: "Certified sustainable timber globally.", bgImage: "https://images.unsplash.com/photo-1541888941259-77347ae65303?q=80&w=2560&auto=format&fit=crop" }} 
                  pt={{ title: "Exportação / Industrial", label: "Cadeia de Suprimentos", content: "Madeira sustentável certificada globalmente.", bgImage: "https://images.unsplash.com/photo-1541888941259-77347ae65303?q=80&w=2560&auto=format&fit=crop" }} 
                />} />
                <Route path="/products/local" element={<DetailPageWrapper 
                  en={{ title: "Local Products", label: "Community", content: "Artisanal and structural resources.", bgImage: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2560&auto=format&fit=crop" }} 
                  pt={{ title: "Produtos Locais", label: "Comunidade", content: "Recursos artesanais e estruturais.", bgImage: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2560&auto=format&fit=crop" }} 
                />} />

                {/* Sustainability Slugs */}
                <Route path="/sustainability/practices" element={<DetailPageWrapper 
                  en={{ title: "Sustainability Practices", label: "Standards", content: "Operational standards for density." }} 
                  pt={{ title: "Práticas de Sustentabilidade", label: "Padrões", content: "Padrões operacionais de densidade." }} 
                />} />
                <Route path="/sustainability/relations" element={<DetailPageWrapper 
                  en={{ title: "Community Relations", label: "Social", content: "Collaboration for shared prosperity." }} 
                  pt={{ title: "Relações Comunitárias", label: "Social", content: "Colaboração para prosperidade partilhada." }} 
                />} />
                <Route path="/sustainability/impact" element={<DetailPageWrapper 
                  en={{ title: "Environmental Impact", label: "Metrics", content: "Live dashboard of ecological indicators." }} 
                  pt={{ title: "Impacto Ambiental", label: "Métricas", content: "Dashboard ao vivo de indicadores ecológicos." }} 
                />} />
              </Routes>
            </AnimatePresence>
            <Newsletter />
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}
