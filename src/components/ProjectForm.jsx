import { useState } from 'react';

const SERVICES = ['Spreadsheet', 'Document', 'Form', 'Slide', 'Drive', 'Gmail', 'Calendar', 'Other']; // Service names usually kept in English or Katakana, keeping English for now as requested by typical dev users, or change to Katakana if strictly Japanese. The user said "Project Title etc to Japanese", implying labels. Let's keep values as is or Katakana? Let's stick to English for technical terms like Spreadsheet but change labels.

export default function ProjectForm({ project, onSave, onCancel }) {
    const [formData, setFormData] = useState(
        project || {
            title: '',
            overview: '',
            useCase: '',
            setupGuide: '',
            codeUnits: []
        }
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Code Unit Handlers
    const addCodeUnit = () => {
        setFormData(prev => ({
            ...prev,
            codeUnits: [
                ...prev.codeUnits,
                { name: '', service: 'Spreadsheet', role: '', code: '', guide: '' }
            ]
        }));
    };

    const updateCodeUnit = (index, field, value) => {
        const newUnits = [...formData.codeUnits];
        newUnits[index] = { ...newUnits[index], [field]: value };
        setFormData(prev => ({ ...prev, codeUnits: newUnits }));
    };

    const removeCodeUnit = (index) => {
        const newUnits = formData.codeUnits.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, codeUnits: newUnits }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-2">
                <button onClick={onCancel}>キャンセル</button>
                <h2>{project ? 'プロジェクト編集' : '新規プロジェクト登録'}</h2>
                <button className="primary" form="project-form" type="submit">保存する</button>
            </div>

            <div className="card">
                <form id="project-form" onSubmit={handleSubmit} className="flex flex-col gap-2">
                    <label>プロジェクト名（題名） *</label>
                    <input
                        name="title"
                        required
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="例：請求書自動生成システム"
                    />

                    <label>概要説明 *</label>
                    <textarea
                        name="overview"
                        required
                        rows={3}
                        value={formData.overview}
                        onChange={handleChange}
                        placeholder="このシステムは何をするものですか？（全体像）"
                    />

                    <label>利用シーン</label>
                    <input
                        name="useCase"
                        value={formData.useCase}
                        onChange={handleChange}
                        placeholder="誰が、どんな時に使いますか？"
                    />

                    <label>導入手順（全体）</label>
                    <textarea
                        name="setupGuide"
                        rows={4}
                        value={formData.setupGuide}
                        onChange={handleChange}
                        placeholder="手順1... 手順2..."
                    />
                </form>
            </div>

            <div className="flex justify-between items-center mt-4 mb-2">
                <h3>コードユニット</h3>
                <button className="primary" onClick={addCodeUnit}>+ ユニットを追加</button>
            </div>

            {formData.codeUnits.map((unit, index) => (
                <div key={index} className="card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
                    <div className="flex justify-between items-center mb-2">
                        <h4>ユニット #{index + 1}</h4>
                        <button
                            type="button"
                            className="danger"
                            style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}
                            onClick={() => removeCodeUnit(index)}
                        >
                            削除
                        </button>
                    </div>

                    <div className="grid-cols-2">
                        <div>
                            <label className="text-sm">ユニット名 *</label>
                            <input
                                value={unit.name}
                                onChange={e => updateCodeUnit(index, 'name', e.target.value)}
                                placeholder="例：Spreadsheet側コード"
                                required
                            />
                        </div>
                        <div>
                            <label className="text-sm">対象サービス</label>
                            <input
                                list="service-options"
                                value={unit.service}
                                onChange={e => updateCodeUnit(index, 'service', e.target.value)}
                                placeholder="選択または入力"
                            />
                            <datalist id="service-options">
                                {SERVICES.map(s => <option key={s} value={s} />)}
                            </datalist>
                        </div>
                    </div>

                    <label className="text-sm">コードの役割 *</label>
                    <input
                        value={unit.role}
                        onChange={e => updateCodeUnit(index, 'role', e.target.value)}
                        placeholder="このコードは具体的に何を担当しますか？"
                        required
                    />

                    <label className="text-sm">コード *</label>
                    <textarea
                        rows={10}
                        style={{ fontFamily: 'monospace' }}
                        value={unit.code}
                        onChange={e => updateCodeUnit(index, 'code', e.target.value)}
                        placeholder="ここにコードを貼り付けてください..."
                        required
                    />

                    <label className="text-sm">個別導入手順 (任意)</label>
                    <input
                        value={unit.guide}
                        onChange={e => updateCodeUnit(index, 'guide', e.target.value)}
                        placeholder="トリガー設定など、忘れがちな設定があれば記述"
                    />
                </div>
            ))}

            <div className="mt-4 flex justify-end">
                <button className="primary" form="project-form" type="submit" style={{ width: '200px' }}>保存する</button>
            </div>
        </div>
    );
}
