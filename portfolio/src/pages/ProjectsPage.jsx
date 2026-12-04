import React from 'react';
import Projects from '../components/Projects';

const ProjectsPage = () => {
  return (
    <main style={{ paddingTop: 'clamp(5.5rem, 10vh, 7rem)', paddingBottom: '4rem', background: 'var(--primary-color)' }}>
      <Projects />
    </main>
  );
};

export default ProjectsPage;
