'use client'

import { motion } from 'framer-motion'
import { skillGroups } from '@/lib/worlds/dev/config'
import styles from './Skills.module.css'

export default function Skills() {
    return (
        <section id="skills" className={styles.section}>
            <div className={styles.inner}>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>05 — Expertise</span>
                    <h2 className={styles.title}>SKILLS</h2>
                </div>
                <div className={styles.groups}>
                    {skillGroups.map((group, index) => (
                        <motion.div
                            key={group.name}
                            className={styles.group}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                type: 'spring',
                                damping: 12,
                                stiffness: 160,
                                delay: index * 0.1,
                            }}
                        >
                            <h3 className={styles.groupTitle}>{group.name}</h3>
                            <div className={styles.tags}>
                                {group.skills.map((skill: string) => (
                                    <span key={skill} className={styles.tag}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
