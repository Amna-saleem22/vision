// const AboutSection = () => {
//   return (
//     <>  
// {/* about Section */}
     
//        <style>{`
//         /* UNIQUE CLASS NAME - premium-hotel-about */
//         .premium-hotel-about {
//           background-color: #0A0909;
//           padding: 6rem 2rem;
//           font-family: 'Inter', 'Helvetica Neue', sans-serif;
//           color: #F0EBE1;
//           position: relative;
//           overflow: hidden;
//         }

//         .premium-hotel-about::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: radial-gradient(circle at 0% 50%, rgba(201,169,110,0.08) 0%, transparent 50%);
//           pointer-events: none;
//         }

//         .premium-hotel-container {
//           max-width: 1280px;
//           margin: 0 auto;
//           position: relative;
//           z-index: 2;
//         }

//         .premium-hotel-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 4rem;
//           align-items: center;
//         }

//         /* Left Column - Image */
//         .premium-hotel-image-wrapper {
//           position: relative;
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
//           border: 1px solid rgba(201, 169, 110, 0.25);
//           opacity: 0;
//           transform: translateX(-30px);
//           transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
//                       transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .premium-hotel-image-wrapper.visible {
//           opacity: 1;
//           transform: translateX(0);
//         }

//         .premium-hotel-image {
//           width: 100%;
//           height: 600px;
//           object-fit: cover;
//           display: block;
//           transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .premium-hotel-image-wrapper:hover .premium-hotel-image {
//           transform: scale(1.05);
//         }

//         /* Right Column - Content */
//         .premium-hotel-content {
//           opacity: 0;
//           transform: translateX(30px);
//           transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
//                       transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//           transition-delay: 0.2s;
//         }

//         .premium-hotel-content.visible {
//           opacity: 1;
//           transform: translateX(0);
//         }

//         .premium-hotel-heading {
//           font-size: clamp(2rem, 4vw, 3rem);
//           font-family: 'Playfair Display', Georgia, serif;
//           font-weight: 400;
//           letter-spacing: 0.5px;
//           margin: 0 0 0.5rem 0;
//           color: #F0EBE1;
//           line-height: 1.2;
//         }

//         .premium-hotel-heading span {
//           color: #C9A96E;
//           font-weight: 600;
//           display: block;
//           margin-top: 0.5rem;
//         }

//         .premium-hotel-description {
//           font-size: 1.0625rem;
//           line-height: 1.85;
//           color: rgba(240, 235, 225, 0.7);
//           margin: 2rem 0 2rem 0;
//           max-width: 500px;
//         }

//         .premium-hotel-description p {
//           margin-bottom: 1.5rem;
//         }

//         .premium-hotel-description p:last-child {
//           margin-bottom: 0;
//         }

//         .premium-hotel-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           background: transparent;
//           color: #C9A96E;
//           border: 1.5px solid #C9A96E;
//           border-radius: 50px;
//           padding: 1rem 2.5rem;
//           font-size: 0.9375rem;
//           font-weight: 500;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           text-decoration: none;
//           cursor: pointer;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           position: relative;
//           overflow: hidden;
//           z-index: 1;
//         }

//         .premium-hotel-button::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(135deg, #C9A96E 0%, #A68550 100%);
//           transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           z-index: -1;
//         }

//         .premium-hotel-button:hover {
//           color: #0A0909;
//           transform: translateY(-2px);
//           box-shadow: 0 10px 30px rgba(201, 169, 110, 0.3);
//         }

//         .premium-hotel-button:hover::before {
//           left: 0;
//         }

//         /* Decorative Elements */
//         .premium-hotel-accent {
//           position: absolute;
//           bottom: 0;
//           right: 0;
//           width: 350px;
//           height: 350px;
//           background: radial-gradient(circle at 100% 100%, rgba(201,169,110,0.08) 0%, transparent 70%);
//           pointer-events: none;
//           z-index: 1;
//         }

//         /* Responsive Design */
//         @media (max-width: 1024px) {
//           .premium-hotel-image {
//             height: 500px;
//           }
//         }

//         @media (max-width: 768px) {
//           .premium-hotel-about {
//             padding: 4rem 1.5rem;
//           }

//           .premium-hotel-grid {
//             grid-template-columns: 1fr;
//             gap: 2.5rem;
//           }

//           .premium-hotel-image-wrapper {
//             max-width: 600px;
//             margin: 0 auto;
//           }

//           .premium-hotel-image {
//             height: 400px;
//           }

//           .premium-hotel-content {
//             text-align: center;
//           }

//           .premium-hotel-description {
//             margin-left: auto;
//             margin-right: auto;
//           }

//           .premium-hotel-button {
//             margin: 0 auto;
//           }
//         }

//         @media (max-width: 480px) {
//           .premium-hotel-about {
//             padding: 3rem 1rem;
//           }

//           .premium-hotel-image {
//             height: 300px;
//           }

//           .premium-hotel-heading {
//             font-size: 1.75rem;
//           }

//           .premium-hotel-description {
//             font-size: 1rem;
//           }

//           .premium-hotel-button {
//             padding: 0.875rem 2rem;
//             font-size: 0.9rem;
//           }
//         }

//         /* Smooth scrolling for the whole page */
//         html { scroll-behavior: smooth; }

//         /* About section light mode */
//         [data-theme="light"] .premium-hotel-about {
//           background-color: #F7F4EF;
//           color: #1A1612;
//         }
//         [data-theme="light"] .premium-hotel-about::before {
//           background: radial-gradient(circle at 0% 50%, rgba(201,169,110,0.11) 0%, transparent 50%);
//         }
//         [data-theme="light"] .premium-hotel-heading { color: #1A1612; }
//         [data-theme="light"] .premium-hotel-description { color: rgba(26,22,18,0.7); }
//       `}</style>

//       <section ref={sectionRef} className="premium-hotel-about">
//         <div className="premium-hotel-container">
//           <div className="premium-hotel-grid">
//             {/* Left Column - Image */}
//             <div className={`premium-hotel-image-wrapper ${isVisible ? 'visible' : ''}`}>
//               <img
//                 src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
//                 alt="Luxury hotel exterior with infinity pool"
//                 className="premium-hotel-image"
//               />
//             </div>

//             {/* Right Column - Content */}
//             <div className={`premium-hotel-content ${isVisible ? 'visible' : ''}`}>
//               <h2 className="premium-hotel-heading">
//                 About Our
//                 <span>Luxury Hotel</span>
//               </h2>
              
//               <div className="premium-hotel-description">
//                 <p>
//                   Step into a world of timeless elegance where every detail has been 
//                   meticulously curated to exceed the expectations of the most discerning 
//                   travelers. Our sanctuary offers an intimate escape from the ordinary.
//                 </p>
//                 <p>
//                   From the moment you arrive, experience unparalleled comfort and 
//                   personalized service that anticipates your every need. Each space 
//                   tells a story of sophisticated design and uncompromising luxury.
//                 </p>
//               </div>
// <Link to="/about" >
//               <button className="premium-hotel-button">
//              About Our Hotel
//               </button>
//               </Link>
//             </div>
//           </div>
//         </div>
        
//         {/* Decorative accent */}
//         <div className="premium-hotel-accent"></div>
//       </section>
// {/* about Section end */  }

// </>
//     );  

// };

// export default AboutSection;    


import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const AboutSection = () => {
  const theme = useTheme();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={sectionRef}
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        py: { xs: 6, md: 10 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* background glow (replaces ::before + accent) */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 0% 50%, rgba(201,169,110,0.08), transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          
          {/* IMAGE SIDE */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              transform: isVisible ? "translateX(0)" : "translateX(-30px)",
              opacity: isVisible ? 1 : 0,
              transition: "all 0.8s ease",
            }}
          >
            <Box
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                border: `1px solid ${theme.palette.primary.main}40`,
                boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
                height: { xs: 300, md: 500 },
              }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1950&q=80"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.6s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />
            </Box>
          </Grid>

          {/* CONTENT SIDE */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              transform: isVisible ? "translateX(0)" : "translateX(30px)",
              opacity: isVisible ? 1 : 0,
              transition: "all 0.8s ease",
            }}
          >
            <Typography
              variant="h3"
              sx={{ fontFamily: theme.typography.h3.fontFamily }}
            >
              About Our{" "}
              <Box component="span" sx={{ color: "primary.main" }}>
                Luxury Hotel
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mt: 3,
                color: "text.secondary",
                lineHeight: 1.8,
                maxWidth: 500,
              }}
            >
              Step into a world of timeless elegance where every detail has been
              meticulously curated to exceed expectations of the most discerning travelers.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mt: 2,
                color: "text.secondary",
                lineHeight: 1.8,
                maxWidth: 500,
              }}
            >
              From the moment you arrive, experience unparalleled comfort and personalized
              service that anticipates your every need.
            </Typography>

            <Button
              component={Link}
              to="/about"
              variant="outlined"
              sx={{
                mt: 4,
                borderRadius: 50,
                px: 4,
                py: 1.5,
                letterSpacing: 2,
                borderColor: "primary.main",
                color: "primary.main",
                "&:hover": {
                  backgroundColor: "rgba(201,169,110,0.08)",
                  borderColor: "primary.main",
                },
              }}
            >
              About Our Hotel
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutSection;