import {
	Button,
	Input,
	Modal,
	Popconfirm,
	Space,
	Switch,
	Table,
	message,
} from "antd";

import { useEffect, useState } from "react";

import api from "../api/api";

const FeatureFlags = () => {
	const [flags, setFlags] = useState([]);
	const [loading, setLoading] = useState(false);

	const [open, setOpen] = useState(false);

	const [name, setName] = useState("");

	useEffect(() => {
		loadFlags();
	}, []);

	const loadFlags = async () => {
		try {
			setLoading(true);

			const response =
				await api.get("/feature-flags");

			setFlags(response.data.data);
		} catch (err) {
			message.error(
				"Unable to fetch feature flags"
			);
		} finally {
			setLoading(false);
		}
	};

	const createFeature = async () => {
		try {
			await api.post("/feature-flags", {
				name,
			});

			message.success(
				"Feature created"
			);

			setOpen(false);

			setName("");

			loadFlags();
		} catch (err) {
			message.error(
				err.response?.data?.message ||
				"Unable to create feature"
			);
		}
	};

	const toggleFeature = async (id) => {
		try {
			await api.patch(
				`/feature-flags/${id}/toggle`
			);

			message.success(
				"Feature updated"
			);

			loadFlags();
		} catch (err) {
			message.error(
				"Unable to update feature"
			);
		}
	};

	const deleteFeature = async (id) => {
		try {
			await api.delete(
				`/feature-flags/${id}`
			);

			message.success(
				"Feature deleted"
			);

			loadFlags();
		} catch (err) {
			message.error(
				"Unable to delete feature"
			);
		}
	};

	return (
		<>
			<Space
				style={{
					width: "100%",
					justifyContent:
						"space-between",
					marginBottom: 20,
				}}
			>
				<h2>Feature Flags</h2>

				<Button
					type="primary"
					onClick={() => setOpen(true)}
				>
					Create Feature
				</Button>
			</Space>

			<Table
				rowKey="id"
				loading={loading}
				dataSource={flags}
				columns={[
					{
						title: "ID",
						dataIndex: "id",
					},
					{
						title: "Feature",
						dataIndex: "name",
					},
					{
						title: "Enabled",
						render: (_, record) => (
							<Switch
								checked={record.enabled}
								onChange={() =>
									toggleFeature(record.id)
								}
							/>
						),
					},
					{
						title: "Actions",
						render: (_, record) => (
							<Popconfirm
								title="Delete Feature?"
								onConfirm={() =>
									deleteFeature(record.id)
								}
							>
								<Button danger>
									Delete
								</Button>
							</Popconfirm>
						),
					},
				]}
			/>

			<Modal
				title="Create Feature"
				open={open}
				onCancel={() => {
					setOpen(false);
					setName("");
				}}
				onOk={createFeature}
			>
				<Input
					placeholder="Feature Name"
					value={name}
					onChange={(e) =>
						setName(e.target.value)
					}
				/>
			</Modal>
		</>
	);
};

export default FeatureFlags;