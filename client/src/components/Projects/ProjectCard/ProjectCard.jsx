// src/Projects/ProjectCard/ProjectCard.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import './ProjectCard.scss';

const GRADIENTS = [
    'linear-gradient(135deg, #1b1d29 0%, #2b2420 100%)',
    'linear-gradient(135deg, #171b26 0%, #243044 100%)',
    'linear-gradient(135deg, #211d1a 0%, #3a2e22 100%)',
    'linear-gradient(135deg, #161821 0%, #272536 100%)',
    'linear-gradient(135deg, #1c2226 0%, #2d383c 100%)',
    'linear-gradient(135deg, #1f1b24 0%, #34292e 100%)',
];

function pickGradient(name = '') {
    const sum = [...name].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return GRADIENTS[sum % GRADIENTS.length];
}

function getInitials(name = '') {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return 'NH';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export const ProjectCard = ({ projects, featured = false }) => {
    const gradient = pickGradient(projects.name);
    const initials = getInitials(projects.name);

    return (
        <article className={`projectCard ${featured ? 'projectCard--featured' : ''}`}>
            <div className="projectCard-image-wrapper">
                {projects.image_url ? (
                    <img
                        className="projectCardImage"
                        src={projects.image_url}
                        width="400"
                        height="240"
                        alt={`Screenshot of ${projects.name} project`}
                        loading="lazy"
                    />
                ) : (
                    <div
                        className="projectCard-gradient"
                        style={{ background: gradient }}
                        aria-hidden="true"
                    >
                        <span className="projectCard-monogram">{initials}</span>
                    </div>
                )}
            </div>
            <div className="projectCard-body">
                {featured && <span className="projectCard-badge mono">Featured</span>}
                <h3 className="cardTitle">{projects.name}</h3>
                <p className="cardContent">{projects.description}</p>
                {(projects.repo_url || projects.demo_url || projects.writeup_url) && (
                    <div className="projectCard-actions">
                        {projects.repo_url && (
                            <a
                                href={projects.repo_url}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="projectCard-btn projectCard-btn--github"
                                aria-label={`View ${projects.name} on GitHub`}
                            >
                                <FontAwesomeIcon icon={faGithub} />
                                GitHub
                            </a>
                        )}
                        {projects.demo_url && (
                            <a
                                href={projects.demo_url}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="projectCard-btn projectCard-btn--demo"
                                aria-label={`View live demo of ${projects.name}`}
                            >
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                                Live Demo
                            </a>
                        )}
                        {projects.writeup_url && (
                            <a
                                href={projects.writeup_url}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="projectCard-btn projectCard-btn--writeup"
                                aria-label={`Read the case study for ${projects.name}`}
                            >
                                <FontAwesomeIcon icon={faBookOpen} />
                                Case Study
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
};