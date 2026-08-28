import { useState, useEffect } from 'react';
import { Form, Input, Select, DatePicker, Checkbox, Button, Segmented, message } from 'antd';
import dayjs from 'dayjs';
import './App.css';

const { Option } = Select;
const { TextArea } = Input;

function App() {
  const [form] = Form.useForm();
  const [mode, setMode] = useState('create');
  const [submittedData, setSubmittedData] = useState(null);
  const [fileNumber, setFileNumber] = useState('691');
  const [fileDate, setFileDate] = useState('');

  useEffect(() => {
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const d = new Date();
    const formattedDate = `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
    setFileDate(formattedDate);
  }, []);

  const handleModeChange = (value) => {
    setMode(value);
    if (value === 'edit') {
      form.setFieldsValue({
        fullName: 'John Doe',
        email: 'john.doe@email.com',
        phoneNumber: '081234567890',
        gender: 'Male',
        dob: dayjs('1994-03-14'),
        occupation: 'Software Developer',
        bio: 'Front-end developer who enjoys building web applications.',
        agree: true,
      });
      message.info('Sample profile data loaded');
    } else {
      form.resetFields();
      message.info('Form cleared for new profile creation');
    }
  };

  const onFinish = (values) => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    setFileNumber(String(randomNum));
    
    const formattedValues = {
      ...values,
      dobFormatted: values.dob ? values.dob.format('MMMM DD, YYYY') : '',
    };
    
    setSubmittedData(formattedValues);
    message.success('Profile saved successfully');
  };

  const handleReset = () => {
    form.resetFields();
    if (mode === 'edit') {
      setMode('create');
    }
    message.info('Form cleared');
  };

  const handleFileAnother = () => {
    setSubmittedData(null);
    form.resetFields();
    setMode('create');
  };

  return (
    <div className="dossier-card">
      {submittedData ? (
        <div>
          <div className="recorded-stamp">Recorded</div>
          <div className="dossier-header">
            <div className="dossier-meta">
              <span className="file-number">File N.° {fileNumber}</span>
              <span>{fileDate}</span>
            </div>
            <h1 className="dossier-title">Entry on File</h1>
            <p className="dossier-subtitle">Here is what was recorded for File N.° {fileNumber}.</p>
            <div className="dossier-divider" />
          </div>

          <div className="result-list">
            <div className="result-row">
              <span className="result-label">Full Name</span>
              <span className="result-value">{submittedData.fullName}</span>
            </div>

            <div className="result-row">
              <span className="result-label">Email Address</span>
              <span className="result-value">{submittedData.email}</span>
            </div>

            <div className="result-row">
              <span className="result-label">Phone Number</span>
              <span className="result-value">{submittedData.phoneNumber}</span>
            </div>

            <div className="result-row">
              <span className="result-label">Gender</span>
              <span className="result-value">{submittedData.gender}</span>
            </div>

            <div className="result-row">
              <span className="result-label">Date of Birth</span>
              <span className="result-value">{submittedData.dobFormatted}</span>
            </div>

            <div className="result-row">
              <span className="result-label">Occupation</span>
              <span className="result-value">{submittedData.occupation}</span>
            </div>

            {submittedData.bio && (
              <div className="result-bio-box">
                <span className="result-label">Biography</span>
                <p className="result-bio-value">{submittedData.bio}</p>
              </div>
            )}
          </div>

          <div className="result-actions">
            <Button className="dossier-btn-secondary" onClick={handleFileAnother}>
              File Another Entry
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <div className="dossier-header">
            <div className="dossier-meta">
              <span className="file-number">File N.° 691</span>
              <span>{fileDate}</span>
            </div>
            <h1 className="dossier-title">Applicant Registration</h1>
            <p className="dossier-subtitle">Complete every field to file your entry.</p>
            <div className="dossier-divider" />
          </div>

          <div className="mode-selector">
            <Segmented
              className="mode-segmented"
              value={mode}
              onChange={handleModeChange}
              options={[
                { label: 'NEW REGISTRATION', value: 'create' },
                { label: 'EDIT PROFILE', value: 'edit' },
              ]}
            />
          </div>

          <Form
            form={form}
            layout="vertical"
            className="dossier-form"
            onFinish={onFinish}
            autoComplete="off"
            requiredMark={false}
          >
            <Form.Item
              name="fullName"
              label="Full Name"
              rules={[
                { required: true, message: 'enter your full name' },
                { min: 3, message: 'minimum 3 characters' },
              ]}
            >
              <Input placeholder="e.g. Amara Osei" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'enter your email' },
                { type: 'email', message: 'enter a valid email format' },
              ]}
            >
              <Input placeholder="name@example.com" />
            </Form.Item>

            <Form.Item
              name="phoneNumber"
              label="Phone Number"
              rules={[
                { required: true, message: 'enter a phone number' },
                { pattern: /^[0-9]+$/, message: 'must contain only numbers' },
                { min: 10, message: 'minimum 10 digits' },
              ]}
            >
              <Input placeholder="+62 812 3456 7890" />
            </Form.Item>

            <Form.Item
              name="gender"
              label="Gender"
              rules={[{ required: true, message: 'make a selection' }]}
            >
              <Select placeholder="Select gender" style={{ width: '100%' }}>
                <Option value="Male">Male</Option>
                <Option value="Female">Female</Option>
                <Option value="Prefer not to say">Prefer not to say</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="dob"
              label="Date of Birth"
              rules={[{ required: true, message: 'select a date' }]}
            >
              <DatePicker style={{ width: '100%' }} placeholder="mm/dd/yyyy" format="MM/DD/YYYY" />
            </Form.Item>

            <Form.Item
              name="occupation"
              label="Occupation"
              rules={[{ required: true, message: 'enter your occupation' }]}
            >
              <Input placeholder="e.g. Architect" />
            </Form.Item>

            <Form.Item
              name="bio"
              label="Bio"
              rules={[{ max: 200, message: 'maximum 200 characters' }]}
            >
              <TextArea
                rows={4}
                placeholder="A few lines about you..."
                maxLength={200}
                showCount={{
                  formatter: ({ count, maxLength }) => `${count} / ${maxLength}`,
                }}
              />
            </Form.Item>

            <Form.Item
              name="agree"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value ? Promise.resolve() : Promise.reject(new Error('you must agree to the terms')),
                },
              ]}
            >
              <Checkbox>I agree to the Terms and Conditions</Checkbox>
            </Form.Item>

            <Form.Item className="actions-container">
              <div className="actions-container">
                <Button className="dossier-btn-reset" onClick={handleReset}>
                  Reset
                </Button>
                <Button className="dossier-btn-submit" htmlType="submit">
                  Submit Entry
                </Button>
              </div>
            </Form.Item>
          </Form>
        </div>
      )}
    </div>
  );
}

export default App;
