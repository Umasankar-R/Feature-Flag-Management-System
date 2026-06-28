import {
	Button,
	Modal,
	Table,
	Input,
	message,
	Space
} from "antd";

import { useEffect, useState } from "react";

import api from "../api/api";

const Organizations = () => {

	const [organizations, setOrganizations] = useState([]);

	const [loading, setLoading] = useState(false);

	const [open, setOpen] = useState(false);

	const [name, setName] = useState("");

	useEffect(() => {

		loadOrganizations();

	}, []);

	const loadOrganizations = async () => {

		try {

			setLoading(true);

			const response =
				await api.get("/organizations");

			setOrganizations(response.data.data);

		}
		catch (err) {

			message.error("Unable to fetch organizations");

		}
		finally {

			setLoading(false);

		}

	}

	const createOrganization = async () => {

		try {

			await api.post("/organizations", {

				name

			});

			message.success("Created");

			setOpen(false);

			setName("");

			loadOrganizations();

		}
		catch (err) {

			message.error(

				err.response?.data?.message ||

				"Failed"

			);

		}

	}

	return (

		<>

			<Space
				style={{
					width: "100%",
					justifyContent: "space-between",
					marginBottom: 20
				}}
			>

				<h2>

					Organizations

				</h2>

				<Button
					type="primary"
					onClick={() => setOpen(true)}
				>

					Create Organization

				</Button>

			</Space>

			<Table

				loading={loading}

				rowKey="id"

				dataSource={organizations}

				columns={[

					{

						title: "ID",

						dataIndex: "id"

					},

					{

						title: "Name",

						dataIndex: "name"

					},

					{

						title: "Created",

						dataIndex: "created_at"

					}

				]}

			/>

			<Modal

				open={open}

				title="Create Organization"

				onCancel={() => setOpen(false)}

				onOk={createOrganization}

			>

				<Input

					value={name}

					onChange={e => setName(e.target.value)}

					placeholder="Organization Name"

				/>

			</Modal>

		</>

	)

}

export default Organizations;