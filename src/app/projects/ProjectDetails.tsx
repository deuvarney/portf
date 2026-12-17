'use client';

import { useId, useState } from 'react';
import Collapse from '@mui/material/Collapse';
import { ExpandMore } from '@mui/icons-material';

import styles from './styles.module.scss';

export default function ProjectDetails({ children }: { children: React.ReactNode }) {
	const [open, setOpen] = useState(false);
	const id = useId();

	return (
		<div className={styles.details}>
			<button type="button" className={styles.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
				{open ? 'Hide project details' : 'More about this project'}
				<ExpandMore />
			</button>
			<Collapse in={open} timeout={400}>
				<div id={id} className={styles.panel}>{children}</div>
			</Collapse>
		</div>
	);
}
