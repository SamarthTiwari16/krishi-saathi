'use client';

import { useLanguage } from '@/context/LanguageContext';

export const TeamSection = () => {
    const { t } = useLanguage();

    const team = [
        { name: 'Member 1', role: 'Frontend Dev' },
        { name: 'Member 2', role: 'Backend/ML' },
        { name: 'Member 3', role: 'Integration' },
    ];

    return (
        <div className="mt-8 py-6 border-t border-green-100">
            <h3 className="text-center text-green-800 font-semibold mb-4">{t('team_title')}</h3>
            <div className="flex justify-center gap-6 flex-wrap">
                {team.map((member, idx) => (
                    <div key={idx} className="text-center">
                        <div className="w-12 h-12 bg-green-200 rounded-full mx-auto mb-2 flex items-center justify-center text-green-700 font-bold">
                            {member.name[0]}
                        </div>
                        <div className="text-xs font-medium text-gray-700">{member.name}</div>
                        <div className="text-[10px] text-gray-500">{member.role}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};
