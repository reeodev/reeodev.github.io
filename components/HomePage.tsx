'use client';

import { Avatar, Badge, Card, Container, Grid, Group, MantineProvider, Paper, Text } from '@mantine/core';
import { IconBook2, IconBrandCss3, IconBrandHtml5, IconBrandJavascript, IconBrandReact } from '@tabler/icons-react';
import BoringAvatar from 'boring-avatars';
import Link from 'next/link';
import TypeIt from 'typeit-react';
import { resourceUrls } from '@/lib/navigation';

const shortcuts = [
  { Icon: IconBrandReact, title: 'React', color: 'blue', href: resourceUrls.react },
  { Icon: IconBrandHtml5, title: 'HTML', color: 'red', href: resourceUrls.html },
  { Icon: IconBrandCss3, title: 'CSS', color: 'indigo', href: resourceUrls.css },
  { Icon: IconBrandJavascript, title: 'JS', color: 'yellow', href: resourceUrls.javascript },
];

export default function HomePage() {
  return (
    <MantineProvider defaultColorScheme="auto">
      <Container size="lg" pb={64} w="100%">
        <Text
          component="h1"
          fz={{ base: 64, sm: 110 }}
          fw={500}
          ta="center"
          variant="gradient"
          gradient={{ from: 'indigo', to: 'cyan', deg: 45 }}
        >
          Reeodev
        </Text>
        <Text fz={20} ta="center" mt={{ base: -8, sm: -24 }} c="dimmed" mb={52} fw={300} mih={31}>
          <TypeIt
            options={{
              strings: ['Your site design building helper :)'],
              speed: 70,
              loop: true,
              startDelay: 1250,
              loopDelay: 625,
              deleteSpeed: 50,
              nextStringDelay: 4000,
              waitUntilVisible: true,
            }}
          />
        </Text>

        <Grid>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card shadow="sm" p="lg" radius="md" bg="#3b3b3b" c="#fcf0f0" h="100%">
              <Group>
                <Avatar color="blue"><IconBook2 size={26} /></Avatar>
                <Text fw={400} fz={26}>Ready to use</Text>
              </Group>
              <Text fz={16} mt={46}>
                Up to date resources and website that may enhance your working efficiency and save your time!
              </Text>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Grid>
              {shortcuts.map(({ Icon, title, color, href }) => (
                <Grid.Col span={6} key={href}>
                  <Paper component={Link} href={href} shadow="sm" p={{ base: 'sm', sm: 'lg' }} radius="md" bg="#3b3b3b">
                    <Group gap="sm" wrap="nowrap">
                      <Avatar variant="filled" color={color}><Icon /></Avatar>
                      <Text fz={16} c="#fcf0f0">{title}</Text>
                    </Group>
                  </Paper>
                </Grid.Col>
              ))}
            </Grid>
          </Grid.Col>
        </Grid>

        <Grid mt={{ base: 72, md: 128 }}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Badge variant="light" color="blue" size="sm" radius="sm">References</Badge>
            <Text fz={30}>
              Over <Text span c="blue" inherit fz={48}>500+</Text> related libraries / sites covered!
            </Text>
            <Text fz={16} c="dimmed" mt={32}>
              Links from javascript, react, vue, css, design and more, up to date tools to enhance your working efficiency and save your time.
            </Text>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Group justify="center">
              <BoringAvatar
                size={260}
                name="Reemo Mitchell"
                variant="beam"
                colors={['#92A1C6', '#146A7C', '#F0AB3D', '#C271B4', '#C20D90']}
              />
            </Group>
          </Grid.Col>
        </Grid>
      </Container>
    </MantineProvider>
  );
}
