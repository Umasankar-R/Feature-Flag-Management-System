import {
	Button,
	Card,
	Form,
	Input,
	Radio,
	Typography,
	message,
} from "antd";

import { UserOutlined, LockOutlined } from "@ant-design/icons";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import api from "../api/api";

import { useAuth } from "../context/AuthContext";

const { Title } = Typography;

const Login = () => {
	const navigate = useNavigate();

	const { login } = useAuth();

	const [loading, setLoading] = useState(false);

	const onFinish = async (values) => {
		try {
			setLoading(true);

			const endpoint =
				values.role === "SUPER_ADMIN"
					? "/auth/super-admin/login"
					: "/auth/login";

			const response = await api.post(endpoint, {
				email: values.email,
				password: values.password,
			});

			login(response.data);

			message.success("Login Successful");

			if (
				response.data.user.role ===
				"SUPER_ADMIN"
			) {
				navigate("/organizations");
			} else {
				navigate("/feature-flags");
			}
		} catch (err) {
			message.error(
				err.response?.data?.message ||
				"Login Failed"
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div
			style={{
				height: "100vh",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				background: "#f5f5f5",
			}}
		>
			<Card
				style={{
					width: 420,
				}}
			>
				<Title
					level={3}
					style={{
						textAlign: "center",
					}}
				>
					Feature Flag System
				</Title>

				<Form
					layout="vertical"
					onFinish={onFinish}
					initialValues={{
						role: "SUPER_ADMIN",
					}}
				>
					<Form.Item
						label="Login As"
						name="role"
					>
						<Radio.Group>
							<Radio value="SUPER_ADMIN">
								Super Admin
							</Radio>

							<Radio value="ORG_ADMIN">
								Organization Admin
							</Radio>
						</Radio.Group>
					</Form.Item>

					<Form.Item
						label="Email"
						name="email"
						rules={[
							{
								required: true,
							},
						]}
					>
						<Input
							prefix={<UserOutlined />}
						/>
					</Form.Item>

					<Form.Item
						label="Password"
						name="password"
						rules={[
							{
								required: true,
							},
						]}
					>
						<Input.Password
							prefix={<LockOutlined />}
						/>
					</Form.Item>

					<Button
						htmlType="submit"
						type="primary"
						block
						loading={loading}
					>
						Login
					</Button>

					<Button
						type="link"
						block
						onClick={() =>
							navigate("/signup")
						}
					>
						Organization Admin Signup
					</Button>
				</Form>
			</Card>
		</div>
	);
};

export default Login;