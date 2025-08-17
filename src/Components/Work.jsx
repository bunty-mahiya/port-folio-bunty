import React from 'react'

import ProjectCard from './ProjectCard';


const works = [
  {
    imgSrc: '/images/project-1.png',
    title: 'E-Commerce website',
    tags: ['API','Development','eCommerce','Responsive'],
    projectLink: 'https://ecommerce-mini-project-bunty.netlify.app'
  },
  {
    imgSrc: '/images/project-2.png',
    title: 'Netflix Clone',
    tags: ['Development','Responsive','Web-design',],
    projectLink: 'https://prismatic-zuccutto-109038.netlify.app/'
  },
  {
    imgSrc: '/images/project-3.png',
    title: 'Zomato Clone',
    tags: ['Development', 'Web-Design','Responsive'],
    projectLink: 'https://zomato-clone-bunty.netlify.app'
  },
  {
    imgSrc: '/images/project-4.png',
    title: 'Miranda Clone',
    tags: ['Web-design', 'Development','Responsive'],
    projectLink: 'https://maranda-bunty.netlify.app/'
  },
  {
    imgSrc: '/images/project-5.png',
    title: 'superHero Card',
    tags: ['API','Development','Web-Design','Responsive'],
    projectLink: 'https://snazzy-begonia-4a478c.netlify.app/'
  },
  {
    imgSrc: '/images/project-6.png',
    title: 'To-Do-App',
    tags: ['CRUD', 'Development','Responsive'],
    projectLink: 'https://to-do-reacts.netlify.app/'
  },
];

const Work = () => {
  return (
    <section id='work' className='section pt-20 lg:pt-32'>
         <div className="container px-4 mx-auto lg:px-8 xl:max-w-6xl">
            <h2 className="headline-2 text-3xl lg:text-4xl lg:leading-tight font-semibold reveal-up translate-y-20 opacity-0 mb-8">
                My Project Highlights
            </h2>
            
            <div className=" grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
                {
                    works.map(({imgSrc,title,tags,projectLink},key) =>(
                        <ProjectCard 
                        key={key}
                        imgSrc={imgSrc}
                        title={title}
                        tags={tags}
                        projectLink={projectLink} 
                        classes="reveal-up translate-y-20 opacity-0"  
                        />
                    ))
                }
            </div>
         </div>
    </section>
  )
}

export default Work