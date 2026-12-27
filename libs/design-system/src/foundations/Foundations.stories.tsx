import { Box, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { colors } from '@transfer/tokens'

const meta = { title: 'Fundamentos' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Colors: Story = {
  render: () => (
    <SimpleGrid gap="5" minChildWidth="140px">
      {Object.entries(colors).map(([name, value]) => (
        <Box key={name}>
          <Box
            bg={value}
            borderColor="transfer.border"
            borderRadius="md"
            borderWidth="1px"
            h="20"
          />
          <Text fontWeight="600">{name}</Text>
          <Text color="transfer.body" fontSize="sm">
            {value}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  )
}

export const Typography: Story = {
  render: () => (
    <Stack gap="4">
      <Heading fontSize="5xl" fontWeight="700" lineHeight="1.1">
        Noite do Vinil
      </Heading>
      <Heading fontSize="2xl" fontWeight="700">
        Próximos eventos
      </Heading>
      <Text fontWeight="600">Comprar ingresso</Text>
      <Text color="transfer.body" maxW="60ch">
        Portões abrem às 19h. O código muda a cada 15 segundos.
      </Text>
    </Stack>
  )
}
