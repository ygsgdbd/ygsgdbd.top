export type GitHubStarsBadgeProps = {
	repositoryUrl: string;
	productName: string;
};

export function GitHubStarsBadge({
	repositoryUrl,
	productName,
}: GitHubStarsBadgeProps) {
	const repositoryPath = new URL(repositoryUrl).pathname.replace(
		/^\/|\/$/g,
		"",
	);
	const badgeUrl = `https://img.shields.io/github/stars/${repositoryPath}?style=flat&label=Stars&logo=github&color=252525&labelColor=f1f1ef`;

	return (
		<a
			className="github-stars-badge"
			href={repositoryUrl}
			target="_blank"
			rel="noreferrer"
			aria-label={`在 GitHub 查看 ${productName}`}
		>
			<img
				src={badgeUrl}
				alt={`${productName} GitHub Stars`}
				loading="lazy"
				decoding="async"
				onError={(event) => {
					event.currentTarget.parentElement?.setAttribute("hidden", "");
				}}
			/>
		</a>
	);
}
