import React, { useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Paper,
  Divider,
  IconButton,
  Stack,
} from '@mui/material';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KingBedIcon from '@mui/icons-material/KingBed';
import WifiIcon from '@mui/icons-material/Wifi';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import TvIcon from '@mui/icons-material/Tv';
import RoomServiceIcon from '@mui/icons-material/RoomService';
import BathtubIcon from '@mui/icons-material/Bathtub';
import CoffeeIcon from '@mui/icons-material/Coffee';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import SpaIcon from '@mui/icons-material/Spa';
import PoolIcon from '@mui/icons-material/Pool';
import BalconyIcon from '@mui/icons-material/Balcony';
import HotTubIcon from '@mui/icons-material/HotTub';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import LightIcon from '@mui/icons-material/Light';
import DiamondIcon from '@mui/icons-material/Diamond';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import PeopleIcon from '@mui/icons-material/People';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import StarIcon from '@mui/icons-material/Star';
import { useThemeMode } from '../context/ThemeContext';
import { COLORS, LIGHT_COLORS } from '../theme/designSystem';

const roomsData = [
  {
    id: 1,
    name: 'Deluxe Room',
    tagline: 'Refined Comfort for the Discerning Traveller',
    description: `Immerse yourself in a sanctuary of refined elegance within our Deluxe Room — where signature comfort meets sophisticated design. Every detail has been curated to ensure an unparalleled experience, from the hand-stitched linens to the floor-to-ceiling panoramic windows that frame breathtaking city vistas.

Our Deluxe Rooms are thoughtfully appointed with a queen-sized pillow-top bed adorned with 400-thread-count Egyptian cotton, a spa-inspired marble bathroom, and a dedicated work area befitting the modern executive traveller.`,
    price: 'PKR 3,000',
    priceNote: 'per night • taxes & fees inclusive',
    rating: 4.5,
    reviews: 128,
    size: '32 m²',
    capacity: '2 Guests',
    heroImage: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&auto=format',
      'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=900&auto=format',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&auto=format',
      'https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=900&auto=format',
    ],
    amenities: [
      { icon: <KingBedIcon />, label: 'Queen Pillow-Top Bed' },
      { icon: <WifiIcon />, label: 'Complimentary High-Speed WiFi' },
      { icon: <AcUnitIcon />, label: 'Climate Control' },
      { icon: <TvIcon />, label: '55" Smart TV' },
      { icon: <RoomServiceIcon />, label: '24/7 In-Room Dining' },
      { icon: <BathtubIcon />, label: 'Marble En-Suite Bathroom' },
      { icon: <CoffeeIcon />, label: 'Nespresso Machine' },
      { icon: <DiamondIcon />, label: 'Premium Toiletries' },
    ],
    highlights: [
      'Panoramic city views',
      'Turn-down service nightly',
      'Complimentary minibar on arrival',
      'Express laundry & dry cleaning',
      'Access to Fitness Centre & Pool',
    ],
  },
  {
    id: 2,
    name: 'Executive Suite',
    tagline: 'An Exquisite Retreat of Unparalleled Sophistication',
    description: `The Executive Suite redefines the boundaries of luxury hospitality. Spanning a generous 45 square metres, this meticulously crafted suite features sweeping panoramic city views, a dedicated living area for entertaining, and a king-sized master bedroom appointed with the finest materials sourced from around the globe.

Experience gastronomic excellence with a curated in-room minibar stocked with premium spirits, bespoke chocolates, and artisanal snacks. Our dedicated floor butler ensures every wish is fulfilled with seamless, anticipatory service.`,
    price: 'PKR 5,000',
    priceNote: 'per night • taxes & fees inclusive',
    rating: 4.8,
    reviews: 256,
    size: '45 m²',
    capacity: '3 Guests',
    heroImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900&auto=format',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&auto=format',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&auto=format',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&auto=format',
    ],
    amenities: [
      { icon: <KingBedIcon />, label: 'King Pillow-Top Bed' },
      { icon: <BalconyIcon />, label: 'Private Balcony & City View' },
      { icon: <CoffeeIcon />, label: 'Complimentary Breakfast Daily' },
      { icon: <LocalBarIcon />, label: 'Premium Stocked Minibar' },
      { icon: <TvIcon />, label: '65" 4K Smart TV' },
      { icon: <WifiIcon />, label: 'Ultra-Fast Fibre WiFi' },
      { icon: <SpaIcon />, label: 'Separate Living Lounge' },
      { icon: <RoomServiceIcon />, label: 'Dedicated Floor Butler' },
    ],
    highlights: [
      'Panoramic floor-to-ceiling windows',
      'Complimentary daily breakfast for two',
      'Priority access to executive lounge',
      'Twice-daily housekeeping',
      'Personalised check-in & check-out',
    ],
  },
  {
    id: 3,
    name: 'Presidential Suite',
    tagline: 'The Pinnacle of Curated Luxury',
    description: `Reserve your place among an elite league of discerning guests within our crown jewel — the Presidential Suite. This extraordinary 85 square metre sanctuary is the embodiment of curated excellence, featuring a private master bedroom, a formal dining area for intimate gatherings, and a dedicated butler's pantry.

Bathe in the signature Jacuzzi as you absorb the awe-inspiring ocean panorama. With our award-winning personal butler service, every moment of your sojourn is orchestrated to absolute perfection — from bespoke pillow menus to a fully stocked gourmet minibar, tailor-made to your preferences.`,
    price: 'PKR 10,000',
    priceNote: 'per night • taxes & fees inclusive',
    rating: 5.0,
    reviews: 89,
    size: '85 m²',
    capacity: '4 Guests',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&auto=format',
      'https://images.unsplash.com/photo-1617098900591-3f90928e8c54?w=900&auto=format',
      'https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=900&auto=format',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=900&auto=format',
    ],
    amenities: [
      { icon: <KingBedIcon />, label: 'Emperor King Bed' },
      { icon: <SpaIcon />, label: 'Dedicated Living & Dining Areas' },
      { icon: <HotTubIcon />, label: 'Private Jacuzzi with Ocean View' },
      { icon: <LocationCityIcon />, label: 'Panoramic Ocean Panorama' },
      { icon: <RoomServiceIcon />, label: 'Personal Butler Service' },
      { icon: <LightIcon />, label: 'Bespoke Smart Lighting System' },
      { icon: <PoolIcon />, label: 'Private Plunge Pool Access' },
      { icon: <DiamondIcon />, label: 'Signature Amenity Collection' },
    ],
    highlights: [
      'Private ocean-view Jacuzzi',
      'Personal butler on call 24/7',
      'Bespoke pillow & fragrance menu',
      'Chauffeured airport transfer included',
      'Exclusive access to presidential lounge',
    ],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function RoomDetail() {
  const { id } = useParams();
  const { isDark } = useThemeMode();
  const room = roomsData.find(r => r.id === Number(id)) || roomsData[0];

  const C = isDark ? COLORS : LIGHT_COLORS;
  const textPrimary   = isDark ? '#F0EBE1' : '#1A1612';
  const textSecondary = isDark ? 'rgba(240,235,225,0.70)' : 'rgba(26,22,18,0.68)';
  const bgPage        = isDark ? '#0A0909' : '#F7F4EF';
  const cardBg        = isDark ? 'rgba(22,19,14,0.92)' : 'rgba(255,253,249,0.97)';
  const cardBorder    = isDark ? 'rgba(201,169,110,0.14)' : 'rgba(201,169,110,0.2)';
  const cardBorderHover = isDark ? 'rgba(201,169,110,0.42)' : 'rgba(201,169,110,0.5)';

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const heroRef = useRef(null);
  const detailRef = useRef(null);
  const galleryRef = useRef(null);
  const amenitiesRef = useRef(null);

  const isDetailInView   = useInView(detailRef,   { once: true, amount: 0.2 });
  const isGalleryInView  = useInView(galleryRef,  { once: true, amount: 0.2 });
  const isAmenInView     = useInView(amenitiesRef,{ once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroY       = useTransform(scrollYProgress, [0, 1], [0, 80]);

  if (!room) return null;

  return (
    <Box sx={{ bgcolor: bgPage, minHeight: '100vh', overflow: 'hidden' }}>

      {/* ── HERO ── */}
      <Box
        ref={heroRef}
        component={motion.div}
        style={{ opacity: heroOpacity, y: heroY }}
        sx={{
          position: 'relative',
          height: { xs: '70vh', md: '85vh' },
          display: 'flex',
          alignItems: 'flex-end',
          pb: { xs: 5, md: 8 },
          background: `linear-gradient(180deg, rgba(10,9,8,0.25) 0%, rgba(10,9,8,0.75) 100%), url("${room.heroImage}") center/cover no-repeat`,
        }}
      >
        {/* Back Button */}
        <Box sx={{ position: 'absolute', top: { xs: 24, md: 32 }, left: { xs: 20, md: 40 }, zIndex: 10 }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <Button
              component={Link}
              to="/rooms"
              startIcon={<ArrowBackIcon />}
              sx={{
                color: '#F0EBE1',
                bgcolor: 'rgba(10,9,8,0.5)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(201,169,110,0.3)',
                borderRadius: 3,
                px: 2.5,
                py: 1,
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.875rem',
                '&:hover': { bgcolor: 'rgba(201,169,110,0.15)', borderColor: '#C9A96E' },
              }}
            >
              All Accommodations
            </Button>
          </motion.div>
        </Box>

        <Container maxWidth="lg">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp}>
              <Typography sx={{
                color: '#C9A96E',
                fontFamily: '"Inter", sans-serif',
                fontSize: { xs: '0.7rem', md: '0.8rem' },
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}>
                Luxury Accommodation
              </Typography>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Typography variant="h1" sx={{
                color: '#F0EBE1',
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
                fontWeight: 700,
                lineHeight: 1.05,
                mb: 1.5,
                textShadow: '0 4px 30px rgba(0,0,0,0.5)',
              }}>
                {room.name}
              </Typography>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Typography sx={{
                color: 'rgba(240,235,225,0.82)',
                fontFamily: '"Inter", sans-serif',
                fontSize: { xs: '1rem', md: '1.2rem' },
                fontStyle: 'italic',
                mb: 3,
              }}>
                {room.tagline}
              </Typography>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Stack direction="row" spacing={3} flexWrap="wrap" sx={{ gap: 2 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <SquareFootIcon sx={{ color: '#C9A96E', fontSize: 18 }} />
                  <Typography sx={{ color: 'rgba(240,235,225,0.85)', fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>{room.size}</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <PeopleIcon sx={{ color: '#C9A96E', fontSize: 18 }} />
                  <Typography sx={{ color: 'rgba(240,235,225,0.85)', fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>{room.capacity}</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <StarIcon sx={{ color: '#C9A96E', fontSize: 18 }} />
                  <Typography sx={{ color: 'rgba(240,235,225,0.85)', fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>{room.rating} · {room.reviews} verified reviews</Typography>
                </Stack>
              </Stack>
            </motion.div>
          </motion.div>
        </Container>
      </Box>

      {/* ── MAIN CONTENT ── */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={6}>

          {/* ── LEFT: Description + Gallery + Amenities ── */}
          <Grid item xs={12} md={8}>

            {/* Description */}
            <Box ref={detailRef} component={motion.div}
              variants={fadeInUp} initial="hidden"
              animate={isDetailInView ? 'visible' : 'hidden'}
              sx={{ mb: 7 }}
            >
              <Typography variant="overline" sx={{
                color: '#C9A96E',
                letterSpacing: '0.2em',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.75rem',
                display: 'block',
                mb: 2,
              }}>
                The Experience
              </Typography>
              <Typography variant="h3" sx={{
                color: textPrimary,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                fontWeight: 600,
                mb: 3,
              }}>
                A Curated Sanctuary
              </Typography>
              {room.description.split('\n\n').map((para, i) => (
                <Typography key={i} sx={{
                  color: textSecondary,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: '1.0625rem',
                  lineHeight: 1.85,
                  mb: 2.5,
                }}>
                  {para}
                </Typography>
              ))}
            </Box>

            <Divider sx={{ borderColor: cardBorder, mb: 7 }} />

            {/* Gallery */}
            <Box ref={galleryRef} component={motion.div}
              variants={fadeInUp} initial="hidden"
              animate={isGalleryInView ? 'visible' : 'hidden'}
              sx={{ mb: 7 }}
            >
              <Typography variant="overline" sx={{
                color: '#C9A96E',
                letterSpacing: '0.2em',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.75rem',
                display: 'block',
                mb: 2,
              }}>
                Gallery
              </Typography>
              <Typography variant="h4" sx={{
                color: textPrimary,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontWeight: 600,
                mb: 3,
              }}>
                Inside Your Suite
              </Typography>

              {/* Main image */}
              <Box
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  mb: 2,
                  cursor: 'pointer',
                  border: `1px solid ${cardBorder}`,
                  position: 'relative',
                  '&:hover .gallery-overlay': { opacity: 1 },
                }}
                onClick={() => setLightboxOpen(true)}
              >
                <Box
                  component="img"
                  src={room.gallery[activeGalleryIdx]}
                  alt={room.name}
                  sx={{ width: '100%', height: { xs: 260, md: 420 }, objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease', '&:hover': { transform: 'scale(1.02)' } }}
                />
                <Box className="gallery-overlay" sx={{
                  position: 'absolute', inset: 0,
                  bgcolor: 'rgba(10,9,8,0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0, transition: 'opacity 0.3s ease',
                }}>
                  <Typography sx={{ color: '#F0EBE1', fontFamily: '"Inter", sans-serif', fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    View Fullscreen
                  </Typography>
                </Box>
              </Box>

              {/* Thumbnails */}
              <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${room.gallery.length}, 1fr)`, gap: 1.5 }}>
                {room.gallery.map((img, idx) => (
                  <Box
                    key={idx}
                    onClick={() => setActiveGalleryIdx(idx)}
                    sx={{
                      borderRadius: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: `2px solid ${idx === activeGalleryIdx ? '#C9A96E' : cardBorder}`,
                      transition: 'border-color 0.2s ease',
                    }}
                  >
                    <Box
                      component="img"
                      src={img}
                      alt={`Gallery ${idx + 1}`}
                      sx={{ width: '100%', height: 70, objectFit: 'cover', display: 'block' }}
                    />
                  </Box>
                ))}
              </Box>
            </Box>

            <Divider sx={{ borderColor: cardBorder, mb: 7 }} />

            {/* Amenities */}
            <Box ref={amenitiesRef} component={motion.div}
              variants={stagger} initial="hidden"
              animate={isAmenInView ? 'visible' : 'hidden'}
            >
              <Typography variant="overline" sx={{
                color: '#C9A96E',
                letterSpacing: '0.2em',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.75rem',
                display: 'block',
                mb: 2,
              }}>
                Amenities & Services
              </Typography>
              <Typography variant="h4" sx={{
                color: textPrimary,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontWeight: 600,
                mb: 4,
              }}>
                Everything Curated for You
              </Typography>
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
                gap: 2,
              }}>
                {room.amenities.map((a, i) => (
                  <motion.div key={i} variants={fadeInUp}>
                    <Paper sx={{
                      p: 2.5,
                      bgcolor: cardBg,
                      border: `1px solid ${cardBorder}`,
                      borderRadius: 3,
                      textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': { borderColor: '#C9A96E', transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.2)' },
                    }}>
                      <Box sx={{ color: '#C9A96E', mb: 1, '& svg': { fontSize: 28 } }}>
                        {a.icon}
                      </Box>
                      <Typography sx={{
                        color: textPrimary,
                        fontFamily: '"Inter", sans-serif',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        lineHeight: 1.3,
                      }}>
                        {a.label}
                      </Typography>
                    </Paper>
                  </motion.div>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* ── RIGHT: Booking Card ── */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: { md: 'sticky' }, top: { md: '100px' } }}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <Paper sx={{
                  p: 4,
                  bgcolor: cardBg,
                  border: `1px solid ${cardBorder}`,
                  borderRadius: 4,
                  boxShadow: isDark
                    ? '0 24px 60px rgba(0,0,0,0.5)'
                    : '0 24px 60px rgba(0,0,0,0.1)',
                }}>
                  {/* Price */}
                  <Box sx={{ mb: 3, pb: 3, borderBottom: `1px solid ${cardBorder}` }}>
                    <Typography sx={{
                      color: '#C9A96E',
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontSize: '2rem',
                      fontWeight: 700,
                    }}>
                      {room.price}
                    </Typography>
                    <Typography sx={{
                      color: textSecondary,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.8rem',
                      mt: 0.5,
                    }}>
                      {room.priceNote}
                    </Typography>
                  </Box>

                  {/* Room info chips */}
                  <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 3, gap: 1 }}>
                    <Chip label={room.size} size="small" sx={{
                      bgcolor: 'rgba(201,169,110,0.1)',
                      color: '#C9A96E',
                      border: '1px solid rgba(201,169,110,0.25)',
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.75rem',
                    }} />
                    <Chip label={room.capacity} size="small" sx={{
                      bgcolor: 'rgba(201,169,110,0.1)',
                      color: '#C9A96E',
                      border: '1px solid rgba(201,169,110,0.25)',
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.75rem',
                    }} />
                    <Chip
                      icon={<StarIcon sx={{ '&&': { color: '#C9A96E', fontSize: 14 } }} />}
                      label={`${room.rating} (${room.reviews})`}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(201,169,110,0.1)',
                        color: '#C9A96E',
                        border: '1px solid rgba(201,169,110,0.25)',
                        fontFamily: '"Inter", sans-serif',
                        fontSize: '0.75rem',
                      }}
                    />
                  </Stack>

                  {/* Highlights */}
                  <Box sx={{ mb: 4 }}>
                    <Typography sx={{
                      color: textPrimary,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      mb: 2,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}>
                      Suite Highlights
                    </Typography>
                    <Stack spacing={1.5}>
                      {room.highlights.map((h, i) => (
                        <Stack key={i} direction="row" alignItems="center" spacing={1.5}>
                          <CheckIcon sx={{ color: '#C9A96E', fontSize: 16, flexShrink: 0 }} />
                          <Typography sx={{
                            color: textSecondary,
                            fontFamily: '"Inter", sans-serif',
                            fontSize: '0.875rem',
                            lineHeight: 1.4,
                          }}>
                            {h}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Box>

                  {/* Book Button */}
                  <Button
                    component={Link}
                    to="/login"
                    variant="contained"
                    fullWidth
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      background: 'linear-gradient(135deg, #C9A96E 30%, #A68550 90%)',
                      color: '#0A0909',
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 700,
                      fontSize: '1rem',
                      letterSpacing: '0.04em',
                      py: 1.75,
                      borderRadius: 2,
                      boxShadow: '0 8px 24px rgba(201,169,110,0.3)',
                      mb: 1.5,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #DFC085 0%, #C9A96E 100%)',
                        boxShadow: '0 14px 36px rgba(201,169,110,0.45)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    Reserve This Suite
                  </Button>

                  <Button
                    component={Link}
                    to="/contact"
                    variant="outlined"
                    fullWidth
                    size="large"
                    sx={{
                      color: '#C9A96E',
                      borderColor: 'rgba(201,169,110,0.35)',
                      fontFamily: '"Inter", sans-serif',
                      fontWeight: 500,
                      py: 1.5,
                      borderRadius: 2,
                      '&:hover': { borderColor: '#C9A96E', bgcolor: 'rgba(201,169,110,0.07)' },
                    }}
                  >
                    Enquire with Concierge
                  </Button>

                  <Typography sx={{
                    color: isDark ? 'rgba(240,235,225,0.4)' : 'rgba(26,22,18,0.4)',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '0.75rem',
                    textAlign: 'center',
                    mt: 2,
                  }}>
                    Free cancellation up to 48 hours before check-in
                  </Typography>
                </Paper>
              </motion.div>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightboxOpen && (
          <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            sx={{
              position: 'fixed', inset: 0, zIndex: 9999,
              bgcolor: 'rgba(10,9,8,0.95)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(12px)',
            }}
          >
            <IconButton
              onClick={() => setLightboxOpen(false)}
              sx={{ position: 'absolute', top: 20, right: 20, color: '#F0EBE1', bgcolor: 'rgba(255,255,255,0.1)' }}
            >
              <CloseIcon />
            </IconButton>
            <IconButton
              onClick={(e) => { e.stopPropagation(); setActiveGalleryIdx((activeGalleryIdx - 1 + room.gallery.length) % room.gallery.length); }}
              sx={{ position: 'absolute', left: 20, color: '#F0EBE1', bgcolor: 'rgba(255,255,255,0.1)' }}
            >
              <ArrowBackIcon />
            </IconButton>
            <Box
              component={motion.img}
              key={activeGalleryIdx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={room.gallery[activeGalleryIdx]}
              alt="Gallery"
              onClick={(e) => e.stopPropagation()}
              sx={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: 3, objectFit: 'contain', boxShadow: '0 40px 80px rgba(0,0,0,0.8)' }}
            />
            <IconButton
              onClick={(e) => { e.stopPropagation(); setActiveGalleryIdx((activeGalleryIdx + 1) % room.gallery.length); }}
              sx={{ position: 'absolute', right: 20, color: '#F0EBE1', bgcolor: 'rgba(255,255,255,0.1)' }}
            >
              <ArrowForwardIcon />
            </IconButton>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}
