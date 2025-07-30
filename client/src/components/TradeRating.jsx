import styles from "../styles/TradeRating.module.css";
import { ThumbDown, ThumbUp } from "@mui/icons-material";

const BACKEND_URL = "http://localhost:3001";

function TradeRating({ theirId }) {
	const handleThumbUp = async () => {
		try {
			const response = await fetch(`${BACKEND_URL}/users/${theirId}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ trust: 1 }),
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.error || "Failed to update user");
			}

		} catch (err) {
			console.log(err);
		}
	};

	const handleThumbDown = async () => {
	};

	return (
		<div className="rating">
			<div className={styles.thumbup} onClick={handleThumbUp}>
				<ThumbUp />
			</div>

			<div className={styles.thumbdown} onClick={handleThumbDown}>
				<ThumbDown />
			</div>
		</div>
	);
}

export default TradeRating;
