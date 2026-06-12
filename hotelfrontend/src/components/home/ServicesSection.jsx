const ServicesSection = () => {

    return (    

        <>
        
        {/* Services Section */}
        <Box
          ref={servicesRef}
          component={motion.section}
          initial="hidden"
          animate={isServicesInView ? "visible" : "hidden"}
          variants={staggerContainer}
          sx={{
            py: { xs: 6, sm: 8, md: 10, lg: 12 },
            px: { xs: 2, sm: 3, md: 4 },
            background: sectionAltBg,
            position: 'relative',
            transition: 'background 0.38s ease',
          }}
        >
          <Container 
            maxWidth={CONTAINER.wide}
            sx={{
              px: { xs: 2, sm: 3, md: 4 },
            }}
          >
            <motion.div variants={fadeInUp}>
              <Typography
                variant="h2"
                align="center"
                sx={{
                  color: textPrimary,
                  mb: { xs: 1, sm: 2 },
                  fontSize: { 
                    xs: '1.8rem', 
                    sm: '2.2rem', 
                    md: '2.5rem', 
                    lg: '3rem' 
                  },
                  lineHeight: 1.2,
                }}
              >
                Premium
                <Typography 
                  component="span" 
                  sx={{ 
                    color: COLORS.primaryLight, 
                    ml: { xs: 1, sm: 2 },
                    display: { xs: 'block', sm: 'inline' },
                    fontSize: { 
                      xs: '1.8rem', 
                      sm: '2.2rem', 
                      md: '2.5rem', 
                      lg: '3rem' 
                    },
                  }}
                >
                  Services
                </Typography>
              </Typography>
              <Typography
                variant="body1"
                align="center"
                sx={{
                  color: textMuted,
                  mb: { xs: 4, sm: 5, md: 6, lg: 8 },
                  maxWidth: { xs: '100%', sm: '90%', md: '800px' },
                  mx: 'auto',
                  fontSize: { 
                    xs: '0.875rem', 
                    sm: '0.9375rem', 
                    md: '1rem' 
                  },
                  px: { xs: 2, sm: 3, md: 4 },
                  lineHeight: 1.6,
                }}
              >
                Indulge in our world-class amenities and services designed for the discerning traveler
              </Typography>
            </motion.div>
        
            <Grid 
              container 
              spacing={{ xs: 3, sm: 4, md: 4 }}
              sx={{
                justifyContent: 'center',
              }}
            >
              {services.map((service, index) => (
                <Grid 
                  item 
                  xs={12} 
                  sm={6} 
                  md={4} 
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <motion.div
                    variants={{ ...fadeInUp, hover: { scale: 1.05, y: -10 } }}
                    whileHover="hover"
                    style={{
                      width: '100%',
                      maxWidth: { xs: '100%', sm: '350px', md: '100%' },
                    }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 2.5, sm: 3, md: 3.5 },
                        textAlign: 'center',
                        backgroundColor: cardBg,
                        backdropFilter: 'blur(10px)',
                        border: `1px solid ${cardBorder}`,
                        borderRadius: { xs: 3, sm: 3.5, md: 4 },
                        height: '100%',
                        transition: 'all 0.3s ease-in-out',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        '&:hover': {
                          border: `1px solid ${cardBorderHover}`,
                          boxShadow: isDark ? '0 20px 40px rgba(0,0,0,0.35), 0 0 30px rgba(201,169,110,0.08)' : '0 20px 40px rgba(26,22,18,0.12), 0 0 20px rgba(201,169,110,0.1)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: 'inline-flex',
                          p: { xs: 1.5, sm: 1.75, md: 2 },
                          borderRadius: '50%',
                          background: 'rgba(201,169,110,0.1)',
                          color: COLORS.primaryLight,
                          mb: { xs: 1.5, sm: 2 },
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            background: 'rgba(201,169,110,0.2)',
                            transform: 'scale(1.1)',
                          },
                        }}
                      >
                        {React.cloneElement(service.icon, {
                          sx: { 
                            fontSize: { xs: 30, sm: 35, md: 40 } 
                          }
                        })}
                      </Box>
                      <Typography 
                        variant="h5" 
                        sx={{ 
                          color: textPrimary, 
                          fontWeight: 600, 
                          mb: { xs: 1, sm: 1.5 },
                          fontSize: { 
                            xs: '1.1rem', 
                            sm: '1.2rem', 
                            md: '1.3rem' 
                          },
                        }}
                      >
                        {service.title}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: textSecondary,
                          fontSize: { 
                            xs: '0.8rem', 
                            sm: '0.85rem', 
                            md: '0.875rem' 
                          },
                          lineHeight: 1.6,
                          maxWidth: { xs: '100%', sm: '280px' },
                          mx: 'auto',
                        }}
                      >
                        {service.description}
                      </Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
        {/* Services Section end*/}
        
        
        </>
    );
};

export default ServicesSection;