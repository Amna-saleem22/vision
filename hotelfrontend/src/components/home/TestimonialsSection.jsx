const TestimonialsSection = () => { 
    return (<>
    
        {/* Testimonials Section with Carousel */}
          <Box
            ref={testimonialsRef}
            component={motion.section}
            initial="hidden"
            animate={isTestimonialsInView ? "visible" : "hidden"}
            variants={staggerContainer}
            sx={{
              py: SPACING.sectionY,
              px: SPACING.sectionX,
              backgroundColor: sectionBg,
              position: 'relative',
              transition: 'background-color 0.38s ease',
            }}
          >
            <Container maxWidth={CONTAINER.content}>
              <motion.div variants={fadeInUp}>
                <Typography
                  variant="h2"
                  align="center"
                  sx={{
                    color: textPrimary,
                    mb: 2,
                    fontSize: { xs: '2rem', md: '3rem' },
                  }}
                >
                    Guest
                  <Typography component="span" sx={{ color: COLORS.primaryLight, ml: 2 }}>
                    Experiences
                  </Typography>
                </Typography>
                <Typography
                  variant="body1"
                  align="center"
                  sx={{
                    color: textMuted,
                    mb: 8,
                    maxWidth: '800px',
                    mx: 'auto',
                  }}
                >
                  What our valued guests say about their stay at Luxury Stay Hotel
                </Typography>
              </motion.div>
    
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={1}>
                  <IconButton
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    sx={{
                      color: COLORS.primaryLight,
                      border: `1px solid ${COLORS.borderStrong}`,
                      '&:hover': {
                        backgroundColor: 'rgba(201,169,110,0.1)',
                      },
                    }}
                  >
                    <ChevronLeftIcon />
                  </IconButton>
                </Grid>
    
                <Grid item xs={12} md={10}>
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card
                      sx={{
                        p: SPACING.cardPadding,
                        backgroundColor: cardBg,
                        backdropFilter: 'blur(10px)',
                        border: `1px solid ${cardBorderHover}`,
                        borderRadius: 2,
                      }}
                    >
                      <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={4}>
                          <Box sx={{ textAlign: 'center' }}>
                            <Avatar
                              src={testimonials[currentTestimonial].avatar}
                              sx={{
                                width: 150,
                                height: 150,
                                mx: 'auto',
                                mb: 2,
                                border: `4px solid ${COLORS.primaryLight}`,
                              }}
                            />
                            <Typography variant="h5" sx={{ color: textPrimary, fontWeight: 600 }}>
                              {testimonials[currentTestimonial].name}
                            </Typography>
                            <Typography variant="body2" sx={{ color: COLORS.primaryLight, mb: 1 }}>
                              {testimonials[currentTestimonial].role}
                            </Typography>
                            <Rating
                              value={testimonials[currentTestimonial].rating}
                              readOnly
                              sx={{ color: COLORS.primaryLight }}
                            />
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={8}>
                          <Typography
                            variant="h4"
                            sx={{
                              color: textPrimary,
                              mb: 3,
                              fontSize: { xs: '1.5rem', md: '2rem' },
                            }}
                          >
                            "
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: textSecondary,
                              fontSize: { xs: '1rem', md: '1.2rem' },
                              lineHeight: 1.8,
                              fontStyle: 'italic',
                            }}
                          >
                            {testimonials[currentTestimonial].comment}
                          </Typography>
                          <Typography
                            variant="h4"
                            sx={{
                              color: textPrimary,
                              mt: 3,
                              textAlign: 'right',
                              fontSize: { xs: '1.5rem', md: '2rem' },
                            }}
                          >
                            "
                          </Typography>
                        </Grid>
                      </Grid>
                    </Card>
                  </motion.div>
                </Grid>
    
                <Grid item xs={12} md={1}>
                  <IconButton
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    sx={{
                      color: COLORS.primaryLight,
                      border: `1px solid ${COLORS.borderStrong}`,
                      '&:hover': {
                        backgroundColor: 'rgba(201,169,110,0.1)',
                      },
                    }}
                  >
                    <ChevronRightIcon />
                  </IconButton>
                </Grid>
              </Grid>
    
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 1 }}>
                {testimonials.map((_, index) => (
                  <Box
                    key={index}
                    component={motion.div}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setCurrentTestimonial(index)}
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: index === currentTestimonial ? COLORS.primaryLight : 'rgba(201,169,110,0.25)',
                      cursor: 'pointer',
                      transition: 'background-color 0.3s ease',
                    }}
                  />
                ))}
              </Box>
            </Container>
          </Box>
      {/* Testimonials Section with Carousel  end*/}
    
    
    
    
    </>);
    };
    export default TestimonialsSection;