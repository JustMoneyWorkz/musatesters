import { useState } from 'react'
import { motion } from 'framer-motion'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Location01Icon,
  ShoppingBag01Icon,
  Search01Icon,
  FilterHorizontalIcon,
  FavouriteIcon,
  PlusSignIcon,
} from '@hugeicons/core-free-icons'
import { Product } from '../components/ProductCard'

const CATEGORIES = ['Все', 'Овощи', 'Фрукты', 'Органик']

interface BrowsePageProps {
  products: Product[]
  onAddToCart: (id: string) => void
  onProductClick: (product: Product) => void
}

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function BrowsePage({ products, onAddToCart, onProductClick }: BrowsePageProps) {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <div className="flex flex-col min-h-screen pb-[110px]">
      <div className="px-5 flex flex-col gap-5 pt-6">

        {/* Topbar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between gap-3"
        >
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <p className="text-[13px] font-medium text-muted-foreground">Доставка в</p>
            <div className="flex items-center gap-2 min-w-0">
              <HugeiconsIcon icon={Location01Icon} size={16} color="#2e8b57" />
              <p className="text-[18px] font-bold text-foreground truncate tracking-tighter">Зелёный район</p>
            </div>
          </div>
          <motion.button
            className="w-11 h-11 rounded-full bg-muted flex items-center justify-center shrink-0"
            whileTap={{ scale: 0.88 }}
            aria-label="Корзина"
          >
            <HugeiconsIcon icon={ShoppingBag01Icon} size={22} color="#09090b" />
          </motion.button>
        </motion.div>

        {/* Page title */}
        <div>
          <h1 className="text-[30px] font-bold text-foreground tracking-tighter leading-tight">Все продукты</h1>
          <p className="text-[14px] font-medium text-muted-foreground mt-1">Овощи, фрукты, зелень и ежедневные товары</p>
        </div>

        {/* Search row */}
        <div className="flex items-center gap-3">
          <motion.button
            className="flex-1 h-14 rounded-[24px] bg-muted flex items-center gap-3 px-4 text-left"
            whileTap={{ scale: 0.98 }}
            aria-label="Поиск"
          >
            <HugeiconsIcon icon={Search01Icon} size={20} color="#9aa3ae" />
            <span className="text-[15px] font-medium text-muted-foreground truncate">Поиск фруктов, овощей...</span>
          </motion.button>
          <motion.button
            className="w-14 h-14 rounded-[24px] bg-foreground flex items-center justify-center shrink-0"
            whileTap={{ scale: 0.88 }}
            aria-label="Фильтры"
          >
            <HugeiconsIcon icon={FilterHorizontalIcon} size={22} color="#ffffff" />
          </motion.button>
        </div>

        {/* Hero card */}
        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          whileTap={{ scale: 0.97 }}
          className="w-full rounded-[28px] p-5 flex items-center gap-4 relative overflow-hidden text-left"
          style={{ background: 'linear-gradient(135deg, #09090b 0%, #27272a 100%)', minHeight: 168 }}
        >
          <div
            className="absolute w-40 h-40 rounded-full pointer-events-none"
            style={{ right: -40, top: -48, background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 72%)' }}
          />
          <div className="flex-1 min-w-0 flex flex-col gap-2.5 relative z-10">
            <p className="text-[13px] font-medium" style={{ color: 'rgba(255,255,255,0.72)' }}>Выбор дня</p>
            <h2 className="text-[28px] font-bold text-white tracking-tighter leading-tight">Сезонный выбор</h2>
            <p className="text-[14px] font-medium max-w-[150px]" style={{ color: 'rgba(255,255,255,0.80)' }}>
              Свежие фермерские продукты с доставкой
            </p>
            <div
              className="h-9 px-3.5 rounded-[18px] flex items-center w-fit text-[13px] font-bold text-white"
              style={{ background: 'rgba(255,255,255,0.12)' }}
            >
              До 20% скидка
            </div>
          </div>
          <div
            className="w-32 h-32 rounded-[24px] overflow-hidden relative z-10 shrink-0 p-2"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            <img
              src="https://storage.googleapis.com/banani-generated-images/generated-images/fd94fc10-cec7-4312-9d85-41651d8ffc9d.jpg"
              alt="Сезонные овощи"
              className="w-full h-full object-cover rounded-[18px]"
            />
          </div>
        </motion.button>

        {/* Category pills */}
        <div className="flex gap-2.5 overflow-x-auto -mx-5 px-5" style={{ scrollbarWidth: 'none' }}>
          {CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(i)}
              className="h-10 px-4 rounded-[20px] text-[14px] font-bold shrink-0"
              style={
                i === activeCategory
                  ? { background: '#2e8b57', color: '#ffffff' }
                  : { background: 'var(--muted)', color: 'var(--foreground)' }
              }
              whileTap={{ scale: 0.94 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Section head */}
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-bold text-foreground tracking-tighter">Популярное на неделе</h2>
            <p className="text-[14px] font-medium text-muted-foreground mt-1">Лучшие товары с рынка</p>
          </div>
          <button className="text-[14px] font-bold shrink-0" style={{ color: '#2e8b57' }}>Все</button>
        </div>

        {/* Product grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-3"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              className="bg-muted rounded-[26px] p-3 flex flex-col gap-3"
            >
              {/* Media */}
              <motion.button
                onClick={() => onProductClick(product)}
                className="relative h-[132px] rounded-[20px] overflow-hidden bg-card p-2 w-full"
                whileTap={{ scale: 0.97 }}
              >
                <img
                  src={product.imageSrc}
                  alt={product.title}
                  className="w-full h-full object-cover rounded-[16px]"
                />
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.94)' }}>
                  <HugeiconsIcon icon={FavouriteIcon} size={15} color="#09090b" />
                </div>
                {product.discount && (
                  <div
                    className="absolute top-2 left-2 px-2 py-1 rounded-full text-[11px] font-bold"
                    style={{ background: 'rgba(46,139,87,0.12)', color: '#2e8b57' }}
                  >
                    {product.discount}
                  </div>
                )}
              </motion.button>

              {/* Copy */}
              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-bold text-foreground truncate tracking-tight">{product.title}</p>
                <p className="text-[13px] font-medium text-muted-foreground truncate">{product.weight}</p>
              </div>

              {/* Bottom row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="text-[17px] font-bold text-foreground leading-tight">{product.price} ₽</p>
                  {product.oldPrice && (
                    <p className="text-[12px] font-medium text-muted-foreground line-through">{product.oldPrice} ₽</p>
                  )}
                </div>
                <motion.button
                  onClick={() => onAddToCart(product.id)}
                  className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center shrink-0"
                  whileTap={{ scale: 0.85 }}
                  aria-label={`Добавить ${product.title}`}
                >
                  <HugeiconsIcon icon={PlusSignIcon} size={18} color="#ffffff" strokeWidth={2.5} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  )
}
