import { useState } from 'react';

function CodeBlock({ code, language = 'text' }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ position: 'relative' }}>
            <button
                className="copy-btn badge"
                onClick={(e) => { e.stopPropagation(); handleCopy(); }}
                title="クリップボードにコピー"
            >
                {copied ? 'コピーしました！' : 'コピー'}
            </button>
            <pre>
                <code>{code}</code>
            </pre>
        </div>
    );
}

export default function ProjectDetail({ project, onBack, onEdit, onDelete }) {
    if (!project) return null;

    return (
        <div className="animate-fade-in"> // removed card class from here to make it full width/transparent or allow card structure inside
            <div className="flex justify-between items-center mb-2">
                <button onClick={onBack}>&larr; 戻る</button>
                <div className="flex gap-2">
                    <button className="primary" onClick={onEdit}>編集</button>
                    <button className="danger" onClick={onDelete}>削除</button>
                </div>
            </div>

            <div className="card mt-4">
                <h1>{project.title}</h1>
                <div className="flex gap-4 text-sm text-muted mb-2">
                    <span>最終更新日: {new Date(project.updatedAt).toLocaleDateString()}</span>
                    {project.useCase && <span>利用シーン: {project.useCase}</span>}
                </div>

                <h3>概要説明</h3>
                <p>{project.overview}</p>

                {project.setupGuide && (
                    <>
                        <hr style={{ borderColor: 'var(--border-color)', margin: '1.5rem 0' }} />
                        <h3>導入手順</h3>
                        <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{project.setupGuide}</pre>
                    </>
                )}
            </div>

            <h2 className="mt-4">コードユニット</h2>
            {project.codeUnits?.map((unit, index) => (
                <div key={index} className="card">
                    <div className="flex justify-between items-center">
                        <h3>{unit.name} <span className="badge badge-service">{unit.service}</span></h3>
                    </div>
                    <p className="text-muted">{unit.role}</p>

                    <CodeBlock code={unit.code} />

                    {unit.guide && (
                        <div className="mt-4 text-sm">
                            <strong>個別導入手順:</strong>
                            <p>{unit.guide}</p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
