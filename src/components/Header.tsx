import { motion } from 'framer-motion'
import { HugeiconsIcon } from '@hugeicons/react'
import { Search01Icon, FilterHorizontalIcon } from '@hugeicons/core-free-icons'

interface HeaderProps {
  greeting?: string
  name?: string
  avatarSrc?: string
  showFilter?: boolean
  onSearchClick?: () => void
  onFilterClick?: () => void
}

export default function Header({
  greeting = 'Доброе утро 👋',
  name = 'Магазин Муса',
  avatarSrc = 'https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F25-35%2FEuropean%2F2',
  showFilter = false,
  onSearchClick,
  onFilterClick,
}: HeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col gap-5 px-5 pt-6 pb-2"
    >
      {/* Top row: greeting + avatar */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{greeting}</p>
          <h1 className="text-xl font-bold text-foreground tracking-tighter">{name}</h1>
        </div>
        <motion.img
          src={avatarSrc}
          alt="Профиль"
          className="w-11 h-11 rounded-full object-cover"
          whileTap={{ scale: 0.92 }}
        />
      </div>

      {/* Search bar */}
      <motion.button
        onClick={onSearchClick}
        className="flex items-center gap-3 h-14 rounded-full bg-card shadow-card"
        style={{ paddingLeft: 20, paddingRight: showFilter ? 8 : 20 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Поиск"
      >
        <HugeiconsIcon icon={Search01Icon} size={20} color="#9aa3ae" />
        <span className="flex-1 text-left text-[15px] font-medium text-muted-foreground">
          Поиск свежих продуктов...
        </span>
        {showFilter && (
          <motion.div
            onClick={(e) => { e.stopPropagation(); onFilterClick?.() }}
            className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center shrink-0"
            whileTap={{ scale: 0.88 }}
          >
            <HugeiconsIcon icon={FilterHorizontalIcon} size={18} color="#ffffff" />
          </motion.div>
        )}
      </motion.button>
    </motion.div>
  )
}
