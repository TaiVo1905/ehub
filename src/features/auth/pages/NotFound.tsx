import EdgePage from "./EdgePage";

const NotFound = ({ description }: { description?: string }) => {
	return (
		<EdgePage
			title="404"
			description={description || "The page you are looking for doesn't exist."}
		/>
	);
};

export default NotFound;
