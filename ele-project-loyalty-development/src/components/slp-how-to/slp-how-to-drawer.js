import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Drawer } from 'staples-ui';
import { useCloseOnNav } from '../common/drawer-comps';

const HowToDrawer = ({ showDrawer, onClose }) => {
    const drawerRef = useRef();

    useEffect(() => {
        showDrawer && drawerRef.current?.open?.();
    }, [showDrawer]);

    useCloseOnNav(drawerRef);

    return (
        <Drawer ref={drawerRef} onClose={() => onClose?.()}>
            <Drawer.Trigger><></></Drawer.Trigger>
            <Drawer.Content>
                <Drawer.Title>
                    {'Make the most of Easy Rewards'}
                    <Drawer.Close />
                </Drawer.Title>
                <Drawer.Body>
                    <h2>How to save with Easy Rewards!</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ut urna varius, tempus felis eu, commodo quam. Duis quis pulvinar ex, blandit mollis nulla. Aliquam eros neque, sodales non tempus vel, sollicitudin a mauris. Ut ac rhoncus arcu, id rhoncus tortor. Etiam ut arcu sit amet dui commodo pulvinar sit amet ac enim. Curabitur vitae diam massa. Nunc magna metus, eleifend sed est sed, lobortis semper mi. Aenean faucibus enim metus, in euismod mauris sollicitudin et. Etiam pretium lobortis tincidunt. Aliquam posuere felis erat, id consequat ipsum venenatis a. Duis sodales suscipit leo id luctus. Praesent rutrum sem quis sapien porta interdum. Nullam venenatis dignissim tempor.</p>
                    <p>In sit amet justo placerat, lacinia lorem et, scelerisque purus. Duis sagittis, massa ac convallis mattis, turpis neque tempor nunc, eget commodo enim mi ut elit. Mauris ut felis ut nulla auctor egestas et sed elit. Vivamus lacinia ultrices tristique. Phasellus iaculis sit amet tellus et imperdiet. Ut non pharetra ligula, convallis laoreet metus. Fusce pulvinar aliquet sodales. Aenean pulvinar vitae erat eget malesuada. Mauris luctus, odio maximus molestie congue, erat nulla gravida diam, nec interdum urna metus nec purus. Quisque metus nibh, rhoncus eu ligula ut, pharetra euismod lectus. Integer pulvinar sapien risus, ut pellentesque justo scelerisque vehicula. Donec blandit pretium felis, eleifend finibus massa pharetra aliquet. Sed placerat mi eu velit gravida, eget ultricies purus pharetra. Duis a consectetur odio. Maecenas tempor eros finibus, tincidunt tellus a, tincidunt quam.</p>                </Drawer.Body>
            </Drawer.Content>
        </Drawer>
    );
};

HowToDrawer.propTypes = {
    showDrawer: PropTypes.bool,
    onClose: PropTypes.func
};

export default HowToDrawer;