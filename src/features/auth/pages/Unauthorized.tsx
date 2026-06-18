import EdgePage from "./EdgePage";

const Unauthorized = ({ description }: { description?: string }) => {
	return (
		<EdgePage
			title="403"
			description={description || "You do not have permission to access this page."}
		/>
	);
};

export default Unauthorized;
