import { Suspense, lazy, useState } from 'react';
import { Row, Tabs } from 'antd';
import { Typography } from 'antd';
import { Link } from 'react-router-dom';

import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;
const FunctionalComponent = lazy(() => import('./functional-based'));

function SourceCode({ value }) {
    return (
        <Row align="middle" justify="center">
            <Link to={value} target="_blank">
                &lt;/&gt; Source Code
            </Link>
        </Row>
    );
}

const Fallback = () => {
    return (
        <div style={{ textAlign: 'center' }}>
            <Spin indicator={antIcon} />
            <p>Please wait while the component is being loaded.</p>
        </div>
    );
};

function Addmore() {
    // const [type, setType] = useState('class-based');
    //
    // const items = [
    //     {
    //         key: 'class-based',
    //         label: 'Class',
    //         children: (
    //             <Suspense fallback={<Fallback />}>
    //                 <ClassBasedComponent />
    //             </Suspense>
    //         ),
    //     },
    //     {
    //         key: 'functional-based',
    //         label: 'Function',
    //         children: (
    //
    //         ),
    //     },
    // ];
    return (
        <Suspense fallback={<Fallback />}>
            <FunctionalComponent />
        </Suspense>
    );
}

export default Addmore;