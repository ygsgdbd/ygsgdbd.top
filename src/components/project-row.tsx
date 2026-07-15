import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Product } from "#/data/products";

import { GitHubStarsBadge } from "./github-stars-badge";

type ProjectRowProps = {
	product: Product;
	compact?: boolean;
};

export function ProjectRow({ product, compact = false }: ProjectRowProps) {
	const isInternal =
		product.slug === "typeswitch" ||
		product.slug === "listenbar" ||
		product.slug === "v2bar";
	const destination = isInternal
		? `/${product.slug}`
		: (product.websiteUrl ?? product.repositoryUrl);
	const title = <h3>{product.name}</h3>;

	return (
		<article className={`project-row${compact ? " is-compact" : ""}`}>
			<img
				className="project-icon"
				src={product.iconUrl}
				alt=""
				loading="lazy"
			/>
			<div className="project-copy">
				<div className="project-name-line">
					{isInternal ? (
						<Link className="project-title-link" to={destination}>
							{title}
						</Link>
					) : (
						<a
							className="project-title-link"
							href={destination}
							target="_blank"
							rel="noreferrer"
						>
							{title}
						</a>
					)}
					<span className="project-category">{product.category}</span>
					<GitHubStarsBadge
						repositoryUrl={product.repositoryUrl}
						productName={product.name}
					/>
				</div>
				<p>{product.summary}</p>
			</div>
			<div className="project-meta" aria-hidden="true">
				<span>{product.platform}</span>
				<ArrowUpRight size={18} />
			</div>
		</article>
	);
}
