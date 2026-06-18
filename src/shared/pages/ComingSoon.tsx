import { GrInProgress } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ComingSoon = () => {
	const navigate = useNavigate();

	return (
		<div className="flex flex-col items-center justify-center text-center px-4 size-full">
			{/* Icon */}
			<div className="text-5xl mb-4">
				<GrInProgress width={32} height={32} />
			</div>

			{/* Title */}
			<h1 className="text-2xl font-semibold mb-2">
				Feature is developing...
			</h1>

			{/* Description */}
			<p className="text-sm text-gray-500 max-w-md mb-6">
				We are developing this feature to bring you a better experience
			</p>

			{/* Actions */}
			<div className="flex gap-3">
				<Button
					variant="outline"
					className="mt-4 cursor-pointer"
					onClick={() => navigate(-1)}
				>
					Go back
				</Button>
				<Button
					variant="outline"
					className="mt-4 cursor-pointer"
					onClick={() => navigate("/", { replace: true })}
				>
					Back to home
				</Button>
			</div>
		</div>
	);
};

export default ComingSoon;
