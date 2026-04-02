# Trang Web Phim

## Overview
A Vietnamese film website that allows users to search for movies, view detailed information, watch trailers or first episodes, find links to Vietnamese streaming sites, and leave reviews. All displayed movies and streaming options are filtered to show only content available in 720p resolution or higher. The application integrates directly with Vietnamese movie sites to fetch movie data and provides manual data entry capabilities when APIs are unavailable.

## Core Features

### Movie Search
- Users can search for movies by title
- Display search results with basic movie information (title, year, poster)
- Only show movies that have available streams at 720p quality or above
- Interface in Vietnamese language

### Movie Details
- Display comprehensive movie information including:
  - Title and release year
  - Synopsis/plot summary
  - Cast and crew information
  - Movie ratings (if available from external sources)
  - Movie poster and additional images
  - Official trailer or first episode embedded directly in video player (prioritized display)
  - Prominent links with logos to continue watching on Vietnamese movie sites (phimmoi, tvphim, motchill, rophim, hhtm, hoathinh3d, etc.)
  - Only display streaming links that offer 720p quality or higher

### User Reviews
- Users can write and submit reviews for movies in Vietnamese
- Reviews include rating (1-5 stars or 1-10 scale) and written feedback
- Display all reviews for each movie with clear indication these are real viewer ratings
- Highlight star ratings prominently alongside review text
- Users can view their own submitted reviews
- All review interface elements in Vietnamese

### Manual Data Entry System
- Admin interface for manual movie data entry when APIs are unavailable
- Form fields for entering movie information in Vietnamese:
  - Tên phim (Movie title)
  - Năm phát hành (Release year)
  - Mô tả phim (Synopsis)
  - Diễn viên (Cast)
  - Poster URL
  - Trailer/tập đầu URL
  - Chất lượng (Quality - minimum 720p)
  - Links to Vietnamese streaming sites
- Bulk import functionality for multiple movies
- Data validation to ensure 720p+ quality requirement

## Data Storage (Backend)
- Store user-submitted reviews with movie identifier, rating, review text, and timestamp
- Store movie data from both API sources and manual entry (title, year, synopsis, cast information)
- Store Vietnamese streaming site information and logos for display
- Store quality information for movies and streaming links to filter for 720p+ content
- Maintain quality filtering data to ensure only high-resolution content is displayed
- Store manually entered movie data with source tracking
- Cache data from Vietnamese movie site APIs when available

## External Integration
- Primary integration with Vietnamese movie sites (phimmoi, tvphim, motchill, rophim, hhtm, hoathinh3d) APIs when available
- Fallback integration with TMDB API for additional movie information
- Handle API calls in the frontend for better performance
- Implement API detection and fallback mechanisms for Vietnamese sites
- Filter API responses to only include movies with 720p+ quality availability
- Ensure only legal, embeddable content is displayed
- Support for multiple data sources with priority system (Vietnamese sites first, TMDB as backup)

## User Interface
- Movie search interface with results grid showing only 720p+ quality movies
- Individual movie detail pages with:
  - Prioritized embedded trailer or first episode video player
  - Vietnamese streaming platform links section with site logos (filtered for 720p+ streams only)
  - Enhanced review display highlighting real viewer ratings and feedback
- Review submission form in Vietnamese
- Review display section for each movie
- Admin panel for manual data entry with Vietnamese interface
- Data import/export functionality
- Responsive design for desktop and mobile devices
- All content and interface elements displayed in Vietnamese language
- No visible quality badges or messages about 720p filtering displayed to users

## Technical Requirements
- Frontend handles movie API requests from Vietnamese sites and TMDB with quality filtering
- Backend stores and retrieves user reviews
- Backend stores Vietnamese streaming site data and logos
- Backend implements quality filtering logic to ensure only 720p+ content is shown
- Backend supports manual data entry and bulk import functionality
- API integration layer with fallback mechanisms for Vietnamese movie sites
- No user authentication required - reviews are anonymous
- All UI text, buttons, labels, and content in Vietnamese
- Quality filtering operates silently without user-facing notifications
- Data source tracking to identify origin of movie information
