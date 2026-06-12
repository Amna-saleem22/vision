
import React, { useRef } from "react";
import { Link } from "react-router-dom";

import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  IconButton
} from "@mui/material";

import { motion } from "framer-motion";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import { COLORS, CONTAINER, SPACING } from "../theme/designSystem";




const HeroSection =() =>{
    return(
        <>
          <Box
                ref={heroRef}
                component={motion.section}
                style={{
                  opacity: heroOpacity,
                  scale: heroScale,
                  y: heroY,
                }}
                sx={{
                  height: '100vh',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.7) 100%), url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80")'
                    : 'linear-gradient(135deg, rgba(240,235,225,0.87) 0%, rgba(220,210,195,0.76) 100%), url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundAttachment: 'fixed',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at 50% 50%, rgba(201,169,110,0.07) 0%, transparent 55%)',
                    pointerEvents: 'none',
                  },
                }}
              >
                <Container maxWidth={CONTAINER.content}>
                  <Grid container spacing={SPACING.gridGap} alignItems="center">
                    <Grid item xs={12} md={8}>
                      <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                      >
                        <motion.div variants={fadeInUp}>
                          <Typography
                            variant="overline"
                            sx={{
                              color: COLORS.primaryLight,
                              fontSize: '1.2rem',
                              letterSpacing: 3,
                              mb: 2,
                              display: 'block',
                            }}
                          >
                            WELCOME TO LUXURY
                          </Typography>
                        </motion.div>
        
                        <motion.div variants={fadeInUp}>
                          <Typography
                            variant="h1"
                            sx={{
                              color: textPrimary,
                              fontSize: { xs: '2.5rem', md: '4.5rem', lg: '5.5rem' },
                              fontWeight: 700,
                              lineHeight: 1.1,
                              mb: 2,
                              fontFamily: '"Playfair Display", Georgia, serif',
                            }}
                          >
                            Experience
                            <Typography
                              component="span"
                              sx={{
                                display: 'block',
                                background: isDark
                                  ? `linear-gradient(135deg, #F0EBE1 20%, ${COLORS.primaryLight} 75%)`
                                  : `linear-gradient(135deg, #3D2B1F 20%, ${COLORS.primaryDark} 75%)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontSize: { xs: '3rem', md: '5rem', lg: '6rem' },
                                fontFamily: '"Playfair Display", Georgia, serif',
                              }}
                            >
                              Ultimate Luxury
                            </Typography>
                          </Typography>
                        </motion.div>
        
                        <motion.div variants={fadeInUp}>
                          <Typography
                            variant="h5"
                            sx={{
                              color: textSecondary,
                              maxWidth: '600px',
                              mb: 4,
                              fontSize: { xs: '1rem', md: '1.2rem' },
                            }}
                          >
                            Indulge in unparalleled comfort and sophistication at our award-winning hotel. 
                            Where every moment is crafted to perfection.
                          </Typography>
                        </motion.div>
        
                        <motion.div variants={fadeInUp}>
                          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <motion.div whileHover="hover" variants={scaleOnHover}>
                              <Link to="/login" >
                              <Button
                                variant="contained"
                                size="large"
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                  background: `linear-gradient(135deg, ${COLORS.primaryLight} 30%, ${COLORS.primaryDark} 90%)`,
                                  color: '#0A0909',
                                  fontWeight: 700,
                                  fontSize: '1.0rem',
                                  letterSpacing: '0.04em',
                                  py: 1.5,
                                  px: 4,
                                  borderRadius: 2,
                                  boxShadow: '0 8px 24px rgba(201,169,110,0.25)',
                                  '&:hover': {
                                    background: `linear-gradient(135deg, #DFC085 0%, ${COLORS.primaryDark} 100%)`,
                                    boxShadow: '0 14px 36px rgba(201,169,110,0.4)',
                                  },
                                }}
                              >
                                Book Your Stay
                              </Button>
                              </Link>
                            </motion.div>
        
                            <motion.div whileHover="hover" variants={scaleOnHover}>
                              <Button
            component={Link}
            to="/rooms"
            variant="text"
            endIcon={<ArrowForwardIcon />}
            sx={{
              color: COLORS.primaryLight,
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.2rem" },
              py: { xs: 1.5, sm: 2 },
              px: { xs: 3, sm: 4 },
              position: "relative",
              textTransform: "none",
        
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 0,
                height: "2px",
                background: COLORS.primaryLight,
                transition: "width 0.3s ease",
              },
        
              "&:hover::after": {
                width: "80%",
              },
        
              "&:hover": {
                backgroundColor: "transparent",
                color: COLORS.primaryLight,
              },
            }}
          >
            Explore All Luxury Rooms
          </Button>
                            </motion.div>
                          </Stack>
                        </motion.div>
                      </motion.div>
                    </Grid>
                  </Grid>
                </Container>
        
                {/* Scroll Indicator */}
                <motion.div
                  animate={{
                    y: [0, 20, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    position: 'absolute',
                    bottom: 40,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    cursor: 'pointer',
                  }}
                >
                  <IconButton
                    sx={{
                      color: COLORS.primaryLight,
                      border: `2px solid ${COLORS.borderStrong}`,
                      '&:hover': {
                        border: `2px solid ${COLORS.primaryLight}`,
                        backgroundColor: 'rgba(201,169,110,0.08)',
                      },
                    }}
                    aria-label="Scroll down"
                  >
                    <KeyboardArrowDownIcon />
                  </IconButton>
                </motion.div>
              </Box>
        
        
        </>
    );
}

export default HeroSection;