// Line icons (Lucide). Each icon is imported from its own path so only these are bundled.
import type { ComponentType } from 'react';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import Blocks from 'lucide-react-native/icons/blocks';
import BookA from 'lucide-react-native/icons/book-a';
import BookOpen from 'lucide-react-native/icons/book-open';
import Bookmark from 'lucide-react-native/icons/bookmark';
import Briefcase from 'lucide-react-native/icons/briefcase';
import Check from 'lucide-react-native/icons/check';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import ClipboardPaste from 'lucide-react-native/icons/clipboard-paste';
import Coffee from 'lucide-react-native/icons/coffee';
import Cpu from 'lucide-react-native/icons/cpu';
import Ear from 'lucide-react-native/icons/ear';
import ExternalLink from 'lucide-react-native/icons/external-link';
import Eye from 'lucide-react-native/icons/eye';
import EyeOff from 'lucide-react-native/icons/eye-off';
import Flame from 'lucide-react-native/icons/flame';
import FolderHeart from 'lucide-react-native/icons/folder-heart';
import Hand from 'lucide-react-native/icons/hand';
import Headphones from 'lucide-react-native/icons/headphones';
import HeartPulse from 'lucide-react-native/icons/heart-pulse';
import Hotel from 'lucide-react-native/icons/hotel';
import House from 'lucide-react-native/icons/house';
import KeyRound from 'lucide-react-native/icons/key-round';
import Landmark from 'lucide-react-native/icons/landmark';
import Languages from 'lucide-react-native/icons/languages';
import Layers from 'lucide-react-native/icons/layers';
import Lightbulb from 'lucide-react-native/icons/lightbulb';
import MessageCircle from 'lucide-react-native/icons/message-circle';
import Mic from 'lucide-react-native/icons/mic';
import Newspaper from 'lucide-react-native/icons/newspaper';
import NotebookPen from 'lucide-react-native/icons/notebook-pen';
import PartyPopper from 'lucide-react-native/icons/party-popper';
import Pause from 'lucide-react-native/icons/pause';
import PencilLine from 'lucide-react-native/icons/pencil-line';
import Plane from 'lucide-react-native/icons/plane';
import Play from 'lucide-react-native/icons/play';
import Plus from 'lucide-react-native/icons/plus';
import Puzzle from 'lucide-react-native/icons/puzzle';
import Repeat from 'lucide-react-native/icons/repeat';
import RotateCcw from 'lucide-react-native/icons/rotate-ccw';
import Save from 'lucide-react-native/icons/save';
import Search from 'lucide-react-native/icons/search';
import Send from 'lucide-react-native/icons/send';
import Settings from 'lucide-react-native/icons/settings';
import SkipBack from 'lucide-react-native/icons/skip-back';
import SkipForward from 'lucide-react-native/icons/skip-forward';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Square from 'lucide-react-native/icons/square';
import SquarePlay from 'lucide-react-native/icons/square-play';
import Star from 'lucide-react-native/icons/star';
import Stethoscope from 'lucide-react-native/icons/stethoscope';
import Sun from 'lucide-react-native/icons/sun';
import Target from 'lucide-react-native/icons/target';
import Text from 'lucide-react-native/icons/text';
import Trash2 from 'lucide-react-native/icons/trash-2';
import TriangleAlert from 'lucide-react-native/icons/triangle-alert';
import User from 'lucide-react-native/icons/user';
import Users from 'lucide-react-native/icons/users';
import Volume2 from 'lucide-react-native/icons/volume-2';
import VolumeX from 'lucide-react-native/icons/volume-x';
import WholeWord from 'lucide-react-native/icons/whole-word';
import X from 'lucide-react-native/icons/x';
import Zap from 'lucide-react-native/icons/zap';

interface GlyphProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const ICONS = {
  'arrow-left': ArrowLeft,
  'blocks': Blocks,
  'book-a': BookA,
  'book-open': BookOpen,
  'bookmark': Bookmark,
  'briefcase': Briefcase,
  'check': Check,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'circle-check': CircleCheck,
  'clipboard-paste': ClipboardPaste,
  'coffee': Coffee,
  'cpu': Cpu,
  'ear': Ear,
  'external-link': ExternalLink,
  'eye': Eye,
  'eye-off': EyeOff,
  'flame': Flame,
  'folder-heart': FolderHeart,
  'hand': Hand,
  'headphones': Headphones,
  'heart-pulse': HeartPulse,
  'hotel': Hotel,
  'house': House,
  'key-round': KeyRound,
  'landmark': Landmark,
  'languages': Languages,
  'layers': Layers,
  'lightbulb': Lightbulb,
  'message-circle': MessageCircle,
  'mic': Mic,
  'newspaper': Newspaper,
  'notebook-pen': NotebookPen,
  'party-popper': PartyPopper,
  'pause': Pause,
  'pencil-line': PencilLine,
  'plane': Plane,
  'play': Play,
  'plus': Plus,
  'puzzle': Puzzle,
  'repeat': Repeat,
  'rotate-ccw': RotateCcw,
  'save': Save,
  'search': Search,
  'send': Send,
  'settings': Settings,
  'skip-back': SkipBack,
  'skip-forward': SkipForward,
  'sparkles': Sparkles,
  'square': Square,
  'square-play': SquarePlay,
  'star': Star,
  'stethoscope': Stethoscope,
  'sun': Sun,
  'target': Target,
  'text': Text,
  'trash-2': Trash2,
  'triangle-alert': TriangleAlert,
  'user': User,
  'users': Users,
  'volume-2': Volume2,
  'volume-x': VolumeX,
  'whole-word': WholeWord,
  'x': X,
  'zap': Zap,
} satisfies Record<string, ComponentType<GlyphProps>>;

export type IconName = keyof typeof ICONS;

/** Decorative: the text or accessibilityLabel next to it says what it means. */
export function Icon({ name, size = 20, color, strokeWidth = 2.2 }: GlyphProps & { name: IconName }) {
  const Glyph: ComponentType<GlyphProps> = ICONS[name];
  return <Glyph size={size} color={color} strokeWidth={strokeWidth} />;
}
