import React from 'react';
import { Project } from '../../data/projectsData';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Icon } from '../ui/Icon';
import TiltedCard from '../common/TiltedCard';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  isCompleted?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  isCompleted = false
}) => {
  const getDifficultyBadge = () => {
    switch (project.difficulty) {
      case 'beginner':
        return <Badge variant="success" size="sm">Beginner</Badge>;
      case 'intermediate':
        return <Badge variant="warning" size="sm">Intermediate</Badge>;
      case 'advanced':
        return <Badge variant="brand" size="sm">Advanced</Badge>;
      default:
        return <Badge variant="neutral" size="sm">{project.difficulty}</Badge>;
    }
  };

  return (
    <TiltedCard
      containerWidth="100%"
      containerHeight="100%"
      rotateAmplitude={7}
      scaleOnHover={1.02}
      className="project-tilted-card"
    >
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-xl)',
          border: isCompleted ? '1.5px solid var(--success-border)' : '1px solid var(--border-default)',
          boxShadow: isCompleted ? '0 0 16px rgba(16, 185, 129, 0.15)' : 'var(--shadow-md)',
          padding: 'var(--space-6)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at top right, rgba(0, 245, 212, 0.04), transparent 60%), var(--bg-surface)'
        }}
        className="card-plate"
      >
        {/* Top Meta row */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              {getDifficultyBadge()}
              {isCompleted && (
                <Badge variant="success" size="sm" icon={<Icon name="check" size={12} stroke={3} />}>
                  Built
                </Badge>
              )}
            </div>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Icon name="clock" size={14} />
              {project.estimatedTime}
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-xl)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              margin: '0 0 var(--space-2)',
              lineHeight: 1.3
            }}
          >
            {project.title}
          </h3>

          {/* Short Description */}
          <p
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
              margin: '0 0 var(--space-4)',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {project.shortDescription}
          </p>

          {/* Skills Tag Cloud */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: 'var(--space-5)' }}>
            {project.skills.slice(0, 5).map((skill, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-surface-subtle)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {skill}
              </span>
            ))}
            {project.skills.length > 5 && (
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', padding: '2px 4px' }}>
                +{project.skills.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Action Footer */}
        <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)' }}>
          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            size="md"
            onClick={() => onSelect(project)}
            fullWidth
            icon={<Icon name="code" size={16} />}
            iconPosition="left"
          >
            {isCompleted ? 'Resume Workspace' : 'Build Project'}
          </Button>
        </div>
      </div>
    </TiltedCard>
  );
};
export default ProjectCard;
