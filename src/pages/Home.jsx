import SEO from '../components/SEO';
import Hero from '../components/home/Hero';
import AdmissionsOpen from '../components/home/AdmissionsOpen';
import QuickAdmissionForm from '../components/home/QuickAdmissionForm';
import LeadershipMessage from '../components/home/LeadershipMessage';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FeaturedCourses from '../components/home/FeaturedCourses';
import CampusHighlights from '../components/home/CampusHighlights';
import CampusVideo from '../components/home/CampusVideo';
import StudentAchievements from '../components/home/StudentAchievements';
import AwardsRankings from '../components/home/AwardsRankings';
import GalleryPreview from '../components/home/GalleryPreview';
import Testimonials from '../components/home/Testimonials';
import AdmissionTimeline from '../components/home/AdmissionTimeline';
import LatestNews from '../components/home/LatestNews';
import UpcomingEvents from '../components/home/UpcomingEvents';
import FAQ from '../components/home/FAQ';
import CallToAction from '../components/home/CallToAction';
import ContactPreview from '../components/home/ContactPreview';

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <Hero />
      <AdmissionsOpen />
      <QuickAdmissionForm />
      <LeadershipMessage />
      <WhyChooseUs />
      <FeaturedCourses />
      <CampusHighlights />
      <CampusVideo />
      <StudentAchievements />
      <AwardsRankings />
      <GalleryPreview />
      <Testimonials />
      <AdmissionTimeline />
      <LatestNews />
      <UpcomingEvents />
      <FAQ />
      <CallToAction />
      <ContactPreview />
    </>
  );
}
