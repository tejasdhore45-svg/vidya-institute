import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import CampusVideoPlayer from '../ui/CampusVideoPlayer';

export default function CampusVideo() {
  return (
    <section className="section-padding section-alt" aria-labelledby="video-heading">
      <div className="mx-auto max-w-5xl">
        <SectionTitle subtitle="Virtual Tour" title="Experience Our Campus" description="Take a virtual walk through our 50-acre world-class campus." />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="video-frame"
        >
          <CampusVideoPlayer />
        </motion.div>
      </div>
    </section>
  );
}
