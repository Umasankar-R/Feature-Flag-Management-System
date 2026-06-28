import {
	Button,
	Card,
	Form,
	Input,
	Select,
	Typography,
	message
} from "antd";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/api";

const { Title } = Typography;

const Signup = () => {

	const navigate = useNavigate();

	const [organizations, setOrganizations] = useState([]);

	const [loading, setLoading] = useState(false);

	useEffect(() => {

		loadOrganizations();

	}, []);

	const loadOrganizations = async () => {

		try {

			const response =
				await api.get("/organizations/public");

			setOrganizations(response.data.data);

		}
		catch (err) {

			message.error("Unable to load organizations");

		}

	}

	const onFinish = async (values) => {

		try {

			setLoading(true);

			await api.post("/auth/signup", values);

			message.success("Signup Successful");

			navigate("/");

		}
		catch (err) {

			message.error(

				err.response?.data?.message ||

				"Signup Failed"

			);

		}
		finally {

			setLoading(false);

		}

	}

	return (

		<div
			style={{
				height: "100vh",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				background: "#f5f5f5"
			}}
		>

			<Card style={{ width: 450 }}>

				<Title level={3} style={{ textAlign: "center" }}>

					Organization Admin Signup

				</Title>

				<Form
					layout="vertical"
					onFinish={onFinish}
				>

					<Form.Item
						label="Organization"
						name="organizationId"
						rules={[{ required: true }]}
					>

						<Select
							placeholder="Select Organization"
							options={organizations.map(org => ({

								value: org.id,

								label: org.name

							}))}
						/>

					</Form.Item>

					<Form.Item
						label="Name"
						name="name"
						rules={[{ required: true }]}
					>

						<Input />

					</Form.Item>

					<Form.Item
						label="Email"
						name="email"
						rules={[{ required: true }]}
					>

						<Input />

					</Form.Item>

					<Form.Item
						label="Password"
						name="password"
						rules={[{ required: true }]}
					>

						<Input.Password />

					</Form.Item>

					<Button
						htmlType="submit"
						type="primary"
						block
						loading={loading}
					>

						Signup

					</Button>

					<Button
						type="link"
						block
						onClick={() => navigate("/")}
					>

						Back to Login

					</Button>

				</Form>

			</Card>

		</div>

	)

}

export default Signup;