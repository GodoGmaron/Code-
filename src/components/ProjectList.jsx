export default function ProjectList({ projects, onSelect, loading }) {
    if (loading) {
        return <div className="text-muted text-center mt-4">読み込み中...</div>;
    }

    if (projects.length === 0) {
        return (
            <div className="text-center mt-4">
                <p className="text-muted">プロジェクトがまだありません。「新規プロジェクト作成」から始めましょう！</p>
            </div>
        );
    }

    return (
        <div className="grid-cols-2">
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="card animate-fade-in"
                    onClick={() => onSelect(project)}
                >
                    <div className="flex justify-between items-center mb-2">
                        <h2>{project.title}</h2>
                        <span className="text-sm">{new Date(project.updatedAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-muted" style={{ marginBottom: '1rem' }}>
                        {project.overview?.length > 100
                            ? project.overview.substring(0, 100) + '...'
                            : project.overview}
                    </p>
                    <div className="flex gap-2">
                        {project.codeUnits?.length > 0 && (
                            <span className="badge">{project.codeUnits.length} ユニット</span>
                        )}
                        {project.useCase && (
                            <span className="badge">{project.useCase}</span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
